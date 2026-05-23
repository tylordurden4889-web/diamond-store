"use client";

import { useEffect, useState } from "react";
import { useRecentlyViewed } from "@/store/recently-viewed";
import { products as allProducts } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";

export function RecentlyViewedRail() {
  const ids = useRecentlyViewed((s) => s.ids);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  if (!hydrated || !ids.length) return null;
  const items = ids.map((id) => allProducts.find((p) => p.id === id)).filter(Boolean) as typeof allProducts;
  if (!items.length) return null;

  return (
    <section className="py-16 md:py-20 border-t">
      <div className="container-tight">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
            For You
          </p>
          <h2 className="heading-display text-2xl md:text-4xl">Recently Viewed</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 md:gap-6">
          {items.slice(0, 6).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
