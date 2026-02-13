import { z } from "zod";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
});

// User schemas
export const createUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(1, "Name is required"),
  role: z.enum(["ADMIN", "MANAGER", "USER"]),
  storeId: z.string().optional().transform(val => val === "" ? undefined : val),
});

export const updateUserSchema = z.object({
  email: z.string().email("Invalid email address").optional(),
  name: z.string().min(1, "Name is required").optional(),
  role: z.enum(["ADMIN", "MANAGER", "USER"]).optional(),
  isActive: z.boolean().optional(),
  storeId: z.string().optional().transform(val => val === "" ? undefined : val),
});

// Product schemas
export const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  category: z.enum(["WINE", "BEER", "SPIRITS", "SODAS"]),
  sku: z.string().min(1, "SKU is required"),
  price: z.number().positive("Price must be positive"),
  cost: z.number().positive("Cost must be positive").optional(),
  imageUrl: z.string().optional().transform(val => {
    if (!val || val === "") return undefined;
    // Accept both absolute URLs and relative paths
    return val;
  }),
  storeId: z.string().optional().transform(val => val === "" ? undefined : val),
});

export const updateProductSchema = createProductSchema.partial().extend({
  isActive: z.boolean().optional(),
});

// Store schemas
export const createStoreSchema = z.object({
  name: z.string().min(1, "Store name is required"),
  location: z.string().min(1, "Location is required"),
});

export const updateStoreSchema = createStoreSchema.partial().extend({
  isActive: z.boolean().optional(),
});

// Inventory schemas
export const updateInventorySchema = z.object({
  quantity: z.number().int().min(0, "Quantity cannot be negative"),
  minStockLevel: z.number().int().min(0).optional(),
  maxStockLevel: z.number().int().min(0).optional(),
});

export const bulkAdjustInventorySchema = z.object({
  adjustments: z.array(
    z.object({
      productId: z.string(),
      storeId: z.string(),
      quantity: z.number().int(),
    })
  ),
});
