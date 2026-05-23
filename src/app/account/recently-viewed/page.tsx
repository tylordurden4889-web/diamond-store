"use client";

import { useEffect, useState } from "react";
import { useRecentlyViewed } from "@/store/recently-viewed";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";

export default function RecentlyViewedPage() {
  const ids = useRecentlyViewed((s) => s.ids);
  const clear = useRecentlyViewed((s) => s.clear);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!hydrated) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl">Recently Viewed</h2>
        {items.length > 0 && (
          <button onClick={clear} className="text-xs underline underline-offset-4">
            Clear history
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8">
          Pieces you view will appear here for easy access.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-6">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
