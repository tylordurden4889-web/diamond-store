"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/store/wishlist";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const clear = useWishlist((s) => s.clear);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  return (
    <div className="container-tight py-12">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">Wishlist</h1>
          <p className="text-sm text-muted-foreground mt-2">
            {hydrated ? `${items.length} ${items.length === 1 ? "item" : "items"}` : ""}
          </p>
        </div>
        {hydrated && items.length > 0 && (
          <Button variant="outline" size="sm" onClick={clear}>Clear all</Button>
        )}
      </div>

      {!hydrated ? null : items.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-2xl mb-3">Nothing saved yet.</p>
          <p className="text-muted-foreground mb-6">Tap the heart on any piece to save it for later.</p>
          <Button asChild>
            <Link href="/shop">Discover Pieces</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-6">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
