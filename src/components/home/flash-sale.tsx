"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function FlashSale({ products }: { products: Product[] }) {
  const [time, setTime] = useState({ h: 23, m: 59, s: 59 });

  useEffect(() => {
    const t = setInterval(() => {
      setTime((p) => {
        let s = p.s - 1;
        let m = p.m;
        let h = p.h;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  if (!products.length) return null;

  return (
    <section className="py-16 md:py-24 bg-foreground text-background">
      <div className="container-tight">
        <div className="mb-10 md:mb-14 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Flame className="h-4 w-4 text-red-400" />
              <p className="text-[11px] uppercase tracking-[0.3em] text-background/70">
                Flash Sale · Today Only
              </p>
            </div>
            <h2 className="heading-display text-3xl md:text-5xl">Up to 40% Off</h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 font-mono text-2xl md:text-3xl tabular-nums"
          >
            {[
              { v: time.h, label: "HRS" },
              { v: time.m, label: "MIN" },
              { v: time.s, label: "SEC" },
            ].map((u, i) => (
              <div key={u.label} className="flex items-center gap-2">
                <div className="text-center">
                  <div className="bg-background/10 px-3 py-2 min-w-[3.5rem]">
                    {String(u.v).padStart(2, "0")}
                  </div>
                  <span className="text-[9px] uppercase tracking-[0.25em] mt-1 block opacity-60">
                    {u.label}
                  </span>
                </div>
                {i < 2 && <span className="opacity-50">:</span>}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop?sale=true"
            className="inline-flex items-center gap-2 border border-background/40 h-12 px-8 text-[11px] uppercase tracking-[0.25em] hover:bg-background hover:text-foreground transition-colors"
          >
            Shop Sale →
          </Link>
        </div>
      </div>
    </section>
  );
}
