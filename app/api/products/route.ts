import { NextResponse } from "next/server";
import { LUXURY_PRODUCTS } from "@/lib/products-data";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const query = searchParams.get("query");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    let products = [...LUXURY_PRODUCTS];

    if (category) {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    if (brand) {
      products = products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (query) {
      const q = query.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (minPrice) {
      products = products.filter((p) => p.price >= parseFloat(minPrice));
    }

    if (maxPrice) {
      products = products.filter((p) => p.price <= parseFloat(maxPrice));
    }

    return NextResponse.json({
      success: true,
      total: products.length,
      products,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch luxury product catalog." }, { status: 500 });
  }
}
