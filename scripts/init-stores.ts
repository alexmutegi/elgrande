import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const databaseUrl = process.env.DATABASE_URL || "file:./dev.db";
const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
});

const prisma = new PrismaClient({
  adapter,
});

async function initStores() {
  try {
    const stores = [
      { name: "Nairobi", location: "Nairobi, Kenya" },
      { name: "Naivasha", location: "Naivasha, Kenya" },
      { name: "Nakuru", location: "Nakuru, Kenya" },
      { name: "Meru", location: "Meru, Kenya" },
      { name: "Mombasa", location: "Mombasa, Kenya" },
    ];

    for (const store of stores) {
      await prisma.store.upsert({
        where: { name: store.name },
        update: { isActive: true },
        create: store,
      });
      console.log(`✅ Store: ${store.name}`);
    }

    console.log("\n✅ All 5 stores initialized!");
  } catch (error) {
    console.error("Error initializing stores:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

initStores();
