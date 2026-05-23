import { notFound } from "next/navigation";
import { ShopView } from "@/components/shop/shop-view";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  return { title: cat?.name ?? "Shop" };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) return notFound();
  const items = getProductsByCategory(category);
  return (
    <ShopView
      products={items}
      title={cat.name}
      eyebrow="Collection"
      description={cat.description}
      heroImage={cat.image}
    />
  );
}
