import { NextResponse } from "next/server";
import { products } from "@/data/products";

/** GET /api/products?category=&q=&sort=&page=&limit= */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category");
  const q = url.searchParams.get("q")?.toLowerCase();
  const sort = url.searchParams.get("sort") ?? "featured";
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit") ?? 12)));

  let list = [...products];
  if (category) list = list.filter((p) => p.categorySlug === category);
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  switch (sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
      break;
    case "bestseller":
      list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  const total = list.length;
  const slice = list.slice((page - 1) * limit, page * limit);

  return NextResponse.json({
    data: slice,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}
