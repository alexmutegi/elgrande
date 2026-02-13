import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const databaseUrl = process.env.DATABASE_URL || "file:./dev.db";
const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
});

const prisma = new PrismaClient({
  adapter,
});

async function createAdmin() {
  try {
    const email = "admin@elgrande.com";
    const password = "admin123";
    const hashedPassword = await bcrypt.hash(password, 10);

    const existingAdmin = await prisma.user.findUnique({
      where: { email },
    });

    if (existingAdmin) {
      console.log("Admin user already exists. Updating password...");
      await prisma.user.update({
        where: { email },
        data: {
          password: hashedPassword,
          role: "ADMIN",
          isActive: true,
        },
      });
      console.log("✅ Admin password updated successfully!");
    } else {
      await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name: "Admin User",
          role: "ADMIN",
          isActive: true,
        },
      });
      console.log("✅ Admin user created successfully!");
    }

    console.log("\nLogin credentials:");
    console.log("Email: admin@elgrande.com");
    console.log("Password: admin123");
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
