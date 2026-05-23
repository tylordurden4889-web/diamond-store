"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function ProductRail({
  eyebrow,
  title,
  href = "/shop",
  products,
  cta = "Shop All",
}: {
  eyebrow?: string;
  title: string;
  href?: string;
  products: Product[];
  cta?: string;
}) {
  if (!products.length) return null;
  return (
    <section className="py-16 md:py-24">
      <div className="container-tight">
        <div className="mb-10 md:mb-14 flex items-end justify-between gap-4 flex-wrap">
          <div>
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                {eyebrow}
              </p>
            )}
            <h2 className="heading-display text-3xl md:text-5xl text-balance">{title}</h2>
          </div>
          <Link href={href} className="luxe-link text-[11px] uppercase tracking-[0.25em]">
            {cta} →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
          {products.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
