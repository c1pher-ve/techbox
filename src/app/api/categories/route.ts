import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { products: true },
        },
      },
      orderBy: { name: "asc" },
    });

    if (categories.length > 0) {
      return NextResponse.json({
        categories: categories.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          description: c.description,
          image: c.image,
          icon: c.icon,
          productCount: c._count.products,
        })),
      });
    }
  } catch {
    // Fallback to static JSON catalog when DB is not connected
  }

  const { categories } = loadGeneratedCatalog();
  return NextResponse.json({
    categories: categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon: c.icon,
      productCount: c.count || 0,
    })),
  });
}
