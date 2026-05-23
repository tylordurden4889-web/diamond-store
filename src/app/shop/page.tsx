import { ShopView } from "@/components/shop/shop-view";
import { products } from "@/data/products";

export const metadata = { title: "Shop All" };

export default function ShopPage() {
  return <ShopView products={products} title="All Products" eyebrow="Shop" />;
}
