import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAdminOrManager, requireAuth } from "@/lib/auth/helpers";
import { bulkAdjustInventorySchema } from "@/lib/utils/validation";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  try {
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get("storeId");
    const productId = searchParams.get("productId");

    const where: any = {};
    if (storeId) where.storeId = storeId;
    if (productId) where.productId = productId;

    const inventories = await prisma.productInventory.findMany({
      where,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            sku: true,
            category: true,
            price: true,
            imageUrl: true,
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
      orderBy: [
        { store: { name: "asc" } },
        { product: { name: "asc" } },
      ],
    });

    return NextResponse.json({ inventories });
  } catch (error) {
    console.error("Error fetching inventory:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await requireAdminOrManager();
  if (session instanceof NextResponse) return session;

  try {
    const body = await request.json();
    const validated = bulkAdjustInventorySchema.parse(body);

    const results = await Promise.all(
      validated.adjustments.map(async (adjustment) => {
        const existing = await prisma.productInventory.findUnique({
          where: {
            productId_storeId: {
              productId: adjustment.productId,
              storeId: adjustment.storeId,
            },
          },
        });

        if (existing) {
          return prisma.productInventory.update({
            where: { id: existing.id },
            data: { quantity: adjustment.quantity },
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  sku: true,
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
          return prisma.productInventory.create({
            data: {
              productId: adjustment.productId,
              storeId: adjustment.storeId,
              quantity: adjustment.quantity,
            },
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  sku: true,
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
      })
    );

    return NextResponse.json({ inventories: results }, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error adjusting inventory:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
