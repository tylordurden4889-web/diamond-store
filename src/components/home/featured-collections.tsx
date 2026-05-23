"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";

export function FeaturedCollections() {
  const featured = categories.slice(0, 3);
  return (
    <section className="py-20 md:py-28">
      <div className="container-tight">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
              The Edit
            </p>
            <h2 className="heading-display text-4xl md:text-6xl text-balance max-w-3xl">
              Featured Collections
            </h2>
          </div>
          <Link
            href="/shop"
            className="self-start md:self-end luxe-link text-[11px] uppercase tracking-[0.25em]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {featured.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Link href={`/shop/${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] bg-secondary overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                    <p className="text-[10px] uppercase tracking-[0.3em] opacity-80 mb-2">
                      Collection 0{i + 1}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl mb-3">{c.name}</h3>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] border-b border-white/60 pb-0.5 group-hover:border-white">
                      Discover <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
