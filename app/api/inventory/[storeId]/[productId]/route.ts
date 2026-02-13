import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAdminOrManager, requireAuth } from "@/lib/auth/helpers";
import { updateInventorySchema } from "@/lib/utils/validation";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ storeId: string; productId: string }> }
) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  try {
    const { storeId, productId } = await params;
    
    const inventory = await prisma.productInventory.findUnique({
      where: {
        productId_storeId: {
          productId,
          storeId,
        },
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            sku: true,
            category: true,
            price: true,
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

    if (!inventory) {
      return NextResponse.json(
        { error: "Inventory not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ inventory });
  } catch (error) {
    console.error("Error fetching inventory:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ storeId: string; productId: string }> }
) {
  const session = await requireAdminOrManager();
  if (session instanceof NextResponse) return session;

  try {
    const { storeId, productId } = await params;
    const body = await request.json();
    const validated = updateInventorySchema.parse(body);

    const existing = await prisma.productInventory.findUnique({
      where: {
        productId_storeId: {
          productId,
          storeId,
        },
      },
    });

    let inventory;
    if (existing) {
      inventory = await prisma.productInventory.update({
        where: { id: existing.id },
        data: validated,
        include: {
          product: {
            select: {
              id: true,
              name: true,
              sku: true,
              category: true,
            },
          },
          store: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });
    } else {
      inventory = await prisma.productInventory.create({
        data: {
          productId,
          storeId,
          ...validated,
        },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              sku: true,
              category: true,
            },
          },
          store: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });
    }

    return NextResponse.json({ inventory });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error updating inventory:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
