# El Grande Backend System Design

## Overview

Backend system for El Grande beverage management with admin authentication, user management, product management, and multi-store inventory tracking.

## System Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend - Admin Dashboard"
        Login[Login Page]
        Dashboard[Dashboard]
        Users[User Management]
        Products[Product Management]
        Stores[Store Management]
        Inventory[Inventory Management]
    end
    
    subgraph "API Layer - Next.js Routes"
        AuthAPI["/api/auth<br/>(login, logout, session)"]
        UsersAPI["/api/users<br/>(CRUD operations)"]
        ProductsAPI["/api/products<br/>(CRUD operations)"]
        StoresAPI["/api/stores<br/>(CRUD operations)"]
        InventoryAPI["/api/inventory<br/>(stock management)"]
    end
    
    subgraph "Authentication & Authorization"
        AuthMiddleware[Auth Middleware]
        SessionManager[Session Manager<br/>JWT Tokens]
        RoleCheck[Role-Based Access Control]
    end
    
    subgraph "Database Layer - Prisma ORM"
        UserModel[(Users Table)]
        ProductModel[(Products Table)]
        StoreModel[(Stores Table)]
        InventoryModel[(ProductInventory Table)]
    end
    
    Login --> AuthAPI
    Dashboard --> AuthMiddleware
    Users --> UsersAPI
    Products --> ProductsAPI
    Stores --> StoresAPI
    Inventory --> InventoryAPI
    
    AuthAPI --> SessionManager
    UsersAPI --> AuthMiddleware
    ProductsAPI --> AuthMiddleware
    StoresAPI --> AuthMiddleware
    InventoryAPI --> AuthMiddleware
    
    AuthMiddleware --> RoleCheck
    RoleCheck --> SessionManager
    
    UsersAPI --> UserModel
    ProductsAPI --> ProductModel
    StoresAPI --> StoreModel
    InventoryAPI --> InventoryModel
    
    ProductModel --> InventoryModel
    StoreModel --> InventoryModel
    UserModel --> ProductModel
```

## Database Relationships

```mermaid
erDiagram
    User ||--o{ Product : creates
    User ||--o{ Product : updates
    Product ||--o{ ProductInventory : "has inventory"
    Store ||--o{ ProductInventory : "stores products"
    
    User {
        string id PK
        string email UK
        string password
        string name
        enum role
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }
    
    Product {
        string id PK
        string name
        string description
        enum category
        string sku UK
        decimal price
        decimal cost
        string imageUrl
        boolean isActive
        string createdById FK
        string updatedById FK
        datetime createdAt
        datetime updatedAt
    }
    
    Store {
        string id PK
        string name UK
        string location
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }
    
    ProductInventory {
        string id PK
        string productId FK
        string storeId FK
        int quantity
        int minStockLevel
        int maxStockLevel
        datetime updatedAt
    }
```

## Technology Stack

### Recommended Stack
- **Framework**: Next.js 16 App Router (API Routes)
- **Database**: PostgreSQL (or SQLite for development)
- **ORM**: Prisma (type-safe database access)
- **Authentication**: NextAuth.js (Auth.js) v5
- **Validation**: Zod
- **Password Hashing**: bcryptjs
- **Session Management**: JWT tokens via NextAuth

### Alternative Stack (Simpler)
- **Database**: SQLite with Prisma (easy setup, can migrate to PostgreSQL later)
- **Auth**: Custom JWT-based auth with NextAuth.js

## Database Schema

### Users Table
```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String    // hashed with bcrypt
  name          String
  role          UserRole  @default(USER)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  // Relations
  createdProducts Product[] @relation("ProductCreator")
  updatedProducts Product[] @relation("ProductUpdater")
  
  @@map("users")
}

enum UserRole {
  ADMIN
  MANAGER
  USER
}
```

### Products Table
```prisma
model Product {
  id            String    @id @default(cuid())
  name          String
  description   String?   @db.Text
  category      ProductCategory
  sku           String    @unique
  price         Decimal   @db.Decimal(10, 2)
  cost          Decimal?  @db.Decimal(10, 2)
  imageUrl      String?
  isActive      Boolean   @default(true)
  
  // Relations
  inventories   ProductInventory[]
  createdBy     User      @relation("ProductCreator", fields: [createdById], references: [id])
  createdById   String
  updatedBy     User?     @relation("ProductUpdater", fields: [updatedById], references: [id])
  updatedById   String?
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  @@map("products")
}

enum ProductCategory {
  WINE
  BEER
  SPIRITS
  SODAS
}
```

### Stores Table
```prisma
model Store {
  id            String    @id @default(cuid())
  name          String    @unique // e.g., "Nairobi", "Naivasha"
  location      String    // Full address
  isActive      Boolean   @default(true)
  
  // Relations
  inventories   ProductInventory[]
  
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  @@map("stores")
}
```

### Product Inventory (Store-Product Junction)
```prisma
model ProductInventory {
  id            String    @id @default(cuid())
  productId     String
  storeId       String
  quantity      Int       @default(0)
  minStockLevel Int       @default(10) // Alert when below this
  maxStockLevel Int?      // Optional max capacity
  
  // Relations
  product       Product   @relation(fields: [productId], references: [id], onDelete: Cascade)
  store         Store     @relation(fields: [storeId], references: [id], onDelete: Cascade)
  
  updatedAt     DateTime  @updatedAt
  
  @@unique([productId, storeId])
  @@map("product_inventory")
  @@index([storeId])
  @@index([productId])
}
```

## API Routes Structure

### Authentication Routes (`/app/api/auth/...`)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/session` - Get current session
- `POST /api/auth/change-password` - Change password (authenticated)

### User Management Routes (`/app/api/users/...`)
- `GET /api/users` - List all users (ADMIN only)
- `GET /api/users/[id]` - Get user by ID (ADMIN only)
- `POST /api/users` - Create user (ADMIN only)
- `PUT /api/users/[id]` - Update user (ADMIN only)
- `DELETE /api/users/[id]` - Deactivate user (ADMIN only)
- `PUT /api/users/[id]/activate` - Activate user (ADMIN only)

### Product Routes (`/app/api/products/...`)
- `GET /api/products` - List products (with filters: category, store, search)
- `GET /api/products/[id]` - Get product by ID
- `POST /api/products` - Create product (ADMIN/MANAGER)
- `PUT /api/products/[id]` - Update product (ADMIN/MANAGER)
- `DELETE /api/products/[id]` - Deactivate product (ADMIN/MANAGER)

### Store Routes (`/app/api/stores/...`)
- `GET /api/stores` - List all stores
- `GET /api/stores/[id]` - Get store by ID
- `POST /api/stores` - Create store (ADMIN only)
- `PUT /api/stores/[id]` - Update store (ADMIN only)
- `DELETE /api/stores/[id]` - Deactivate store (ADMIN only)

### Inventory Routes (`/app/api/inventory/...`)
- `GET /api/inventory` - List inventory (with filters: store, product)
- `GET /api/inventory/[storeId]/[productId]` - Get specific inventory
- `PUT /api/inventory/[storeId]/[productId]` - Update stock quantity (ADMIN/MANAGER)
- `POST /api/inventory/adjust` - Bulk adjust inventory (ADMIN/MANAGER)
- `GET /api/inventory/low-stock` - Get low stock alerts (ADMIN/MANAGER)

## Admin Dashboard Pages

### Layout (`/app/admin/layout.tsx`)
- Sidebar navigation
- Header with user info and logout
- Protected route wrapper (redirects to login if not authenticated)

### Pages
- `/app/admin` - Dashboard (overview: total products, stores, low stock alerts)
- `/app/admin/login` - Admin login page
- `/app/admin/users` - User management (list, create, edit, deactivate)
- `/app/admin/products` - Product management (list, create, edit, filter by category)
- `/app/admin/stores` - Store management (list 5 stores, edit)
- `/app/admin/inventory` - Inventory management (view by store, update quantities)
- `/app/admin/inventory/[storeId]` - Store-specific inventory view

## Authentication Flow

1. **Login**: Admin enters email/password → API validates → Returns JWT token → Sets HTTP-only cookie
2. **Session**: Middleware checks cookie on protected routes → Validates token → Allows/denies access
3. **Logout**: Clears cookie → Invalidates session

### Middleware (`/middleware.ts`)
```typescript
// Protect /admin/* routes
// Check for valid session token
// Redirect to /admin/login if not authenticated
```

## Initial Data Setup

### Default Admin User
- Email: `admin@elgrande.com`
- Password: (set on first setup)
- Role: `ADMIN`

### Default Stores (5)
1. Nairobi
2. Naivasha
3. Nakuru
4. Meru
5. Mombasa

### Product Categories
- Wine
- Beer
- Spirits
- Sodas

## File Structure

```
el-grande-web/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts
│   │   ├── users/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── products/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── stores/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   └── inventory/
│   │       ├── route.ts
│   │       └── [storeId]/
│   │           └── [productId]/
│   │               └── route.ts
│   └── admin/
│       ├── layout.tsx
│       ├── page.tsx (dashboard)
│       ├── login/
│       │   └── page.tsx
│       ├── users/
│       │   ├── page.tsx
│       │   └── [id]/
│       │       └── page.tsx
│       ├── products/
│       │   ├── page.tsx
│       │   └── [id]/
│       │       └── page.tsx
│       ├── stores/
│       │   ├── page.tsx
│       │   └── [id]/
│       │       └── page.tsx
│       └── inventory/
│           ├── page.tsx
│           └── [storeId]/
│               └── page.tsx
├── lib/
│   ├── db/
│   │   └── prisma.ts
│   ├── auth/
│   │   └── session.ts
│   └── utils/
│       └── validation.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── middleware.ts
└── types/
    └── index.ts
```

## Security Considerations

1. **Password Hashing**: Use bcrypt with salt rounds ≥ 10
2. **JWT Tokens**: Short expiration (e.g., 24 hours), refresh tokens for longer sessions
3. **HTTP-only Cookies**: Store tokens in HTTP-only cookies (not localStorage)
4. **CSRF Protection**: Use CSRF tokens for state-changing operations
5. **Input Validation**: Validate all inputs with Zod schemas
6. **SQL Injection**: Prisma ORM prevents SQL injection
7. **Rate Limiting**: Add rate limiting on login endpoints
8. **Role-Based Access**: Check user role before allowing operations

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/elgrande"
# or for SQLite: DATABASE_URL="file:./dev.db"

# Auth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Optional: JWT
JWT_SECRET="your-jwt-secret"
```

## Implementation Steps

1. **Setup Database & Prisma**
   - Install Prisma: `npm install prisma @prisma/client`
   - Initialize: `npx prisma init`
   - Create schema.prisma with models above
   - Run migrations: `npx prisma migrate dev`

2. **Setup Authentication**
   - Install NextAuth.js: `npm install next-auth@beta` (v5)
   - Configure auth provider
   - Create login API route
   - Create middleware for route protection

3. **Create API Routes**
   - User management routes
   - Product routes
   - Store routes
   - Inventory routes

4. **Create Admin Dashboard**
   - Admin layout with sidebar
   - Login page
   - Dashboard overview
   - CRUD pages for users, products, stores, inventory

5. **Seed Initial Data**
   - Create seed script with default admin and 5 stores
   - Run: `npx prisma db seed`

6. **Testing**
   - Test authentication flow
   - Test CRUD operations
   - Test role-based access control

## Future Enhancements

- Product images upload (cloud storage: S3, Cloudinary)
- Inventory history/audit log
- Reports (sales, stock levels, low stock alerts)
- Email notifications for low stock
- Multi-language support
- Export data (CSV, PDF)
- Barcode scanning for products
- Mobile app API endpoints
