"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function BrandStory() {
  return (
    <section className="py-20 md:py-32 overflow-hidden">
      <div className="container-tight">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              The House of MAISON
            </p>
            <h2 className="heading-display text-4xl md:text-6xl text-balance mb-6">
              Crafted slowly. Worn forever.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              We design each piece to outlast trends. Italian wools, Japanese cottons, and Portuguese
              ateliers come together in collections built on three principles: precise construction,
              elevated materials, and quiet confidence.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10">
              Every garment passes through more than forty pairs of hands before reaching yours.
              That is what we mean by modern luxury.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/about"
                className="border border-foreground h-12 px-8 inline-flex items-center text-[11px] uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-colors"
              >
                Read Our Story
              </Link>
              <Link
                href="/about#sustainability"
                className="luxe-link h-12 inline-flex items-center text-[11px] uppercase tracking-[0.25em]"
              >
                Sustainability →
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 pt-10 border-t">
              {[
                { v: "12+", l: "Ateliers" },
                { v: "100%", l: "Traceable" },
                { v: "Lifetime", l: "Repairs" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-3xl md:text-4xl">{s.v}</p>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-secondary overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=85"
                alt="MAISON atelier"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 lg:-left-16 hidden md:block aspect-square w-44 lg:w-56 bg-foreground text-background p-6 lg:p-8 flex flex-col justify-between">
              <p className="font-display text-xl lg:text-2xl leading-tight">
                "Quiet luxury, loud quality."
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] opacity-70">
                — Vogue Arabia
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
