import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create default admin user
  const adminPassword = await hashPassword("admin123"); // Change this in production!
  const admin = await prisma.user.upsert({
    where: { email: "admin@elgrande.com" },
    update: {},
    create: {
      email: "admin@elgrande.com",
      password: adminPassword,
      name: "Admin User",
      role: "ADMIN",
    },
  });
  console.log("Created admin user:", admin.email);

  // Create 5 stores
  const stores = [
    { name: "Nairobi", location: "Nairobi, Kenya" },
    { name: "Naivasha", location: "Naivasha, Kenya" },
    { name: "Nakuru", location: "Nakuru, Kenya" },
    { name: "Meru", location: "Meru, Kenya" },
    { name: "Mombasa", location: "Mombasa, Kenya" },
  ];

  const createdStores = [];
  for (const store of stores) {
    const created = await prisma.store.upsert({
      where: { name: store.name },
      update: {},
      create: store,
    });
    createdStores.push(created);
    console.log(`Created store: ${created.name}`);
  }

  // Create sample products
  const products = [
    {
      name: "Tusker Lager",
      description: "Premium Kenyan lager beer",
      category: "BEER" as const,
      sku: "BEER-001",
      price: 150.0,
      cost: 100.0,
      createdById: admin.id,
    },
    {
      name: "White Cap",
      description: "Light lager beer",
      category: "BEER" as const,
      sku: "BEER-002",
      price: 140.0,
      cost: 95.0,
      createdById: admin.id,
    },
    {
      name: "Kenya Cane",
      description: "Premium Kenyan spirit",
      category: "SPIRITS" as const,
      sku: "SPIRIT-001",
      price: 800.0,
      cost: 500.0,
      createdById: admin.id,
    },
    {
      name: "Chrome Vodka",
      description: "Premium vodka",
      category: "SPIRITS" as const,
      sku: "SPIRIT-002",
      price: 1200.0,
      cost: 800.0,
      createdById: admin.id,
    },
    {
      name: "Kenya Wine",
      description: "Local wine",
      category: "WINE" as const,
      sku: "WINE-001",
      price: 600.0,
      cost: 400.0,
      createdById: admin.id,
    },
    {
      name: "Coca Cola",
      description: "Carbonated soft drink",
      category: "SODAS" as const,
      sku: "SODA-001",
      price: 50.0,
      cost: 30.0,
      createdById: admin.id,
    },
    {
      name: "Fanta Orange",
      description: "Orange flavored soda",
      category: "SODAS" as const,
      sku: "SODA-002",
      price: 50.0,
      cost: 30.0,
      createdById: admin.id,
    },
  ];

  const createdProducts = [];
  for (const product of products) {
    const created = await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    });
    createdProducts.push(created);
    console.log(`Created product: ${created.name} (${created.sku})`);
  }

  // Create sample inventory for each store
  for (const store of createdStores) {
    for (const product of createdProducts) {
      await prisma.productInventory.upsert({
        where: {
          productId_storeId: {
            productId: product.id,
            storeId: store.id,
          },
        },
        update: {},
        create: {
          productId: product.id,
          storeId: store.id,
          quantity: Math.floor(Math.random() * 100) + 20, // Random quantity 20-120
          minStockLevel: 10,
          maxStockLevel: 200,
        },
      });
    }
    console.log(`Created inventory for store: ${store.name}`);
  }

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
