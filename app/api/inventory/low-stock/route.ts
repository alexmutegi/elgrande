import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAdminOrManager } from "@/lib/auth/helpers";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const session = await requireAdminOrManager();
  if (session instanceof NextResponse) return session;

  try {
    // Get all inventories and filter in memory for SQLite compatibility
    const allInventories = await prisma.productInventory.findMany({
      include: {
        product: {
          select: {
            id: true,
            name: true,
            sku: true,
            category: true,
            isActive: true,
          },
        },
        store: {
          select: {
            id: true,
            name: true,
            location: true,
          },
        },
      },
    });

    const inventories = allInventories.filter(
      (inv) => inv.quantity <= inv.minStockLevel
    );

    // Sort by quantity ascending, then by store name
    inventories.sort((a, b) => {
      if (a.quantity !== b.quantity) {
        return a.quantity - b.quantity;
      }
      return a.store.name.localeCompare(b.store.name);
    });

    return NextResponse.json({ inventories });
  } catch (error) {
    console.error("Error fetching low stock:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
