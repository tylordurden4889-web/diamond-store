"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/testimonials";

export function Hero() {
  const [i, setI] = useState(0);
  const slide = heroSlides[i];

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % heroSlides.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[88vh] md:h-[92vh] min-h-[640px] overflow-hidden bg-foreground">
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative h-full container-tight flex flex-col justify-end pb-16 md:pb-24 text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="text-[11px] uppercase tracking-[0.4em] opacity-90">
              {slide.eyebrow}
            </span>
            <h1 className="mt-4 heading-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-balance">
              {slide.title} <em className="not-italic font-display italic">{slide.titleAccent}</em>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-white/85 leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href={slide.href}
                className="group inline-flex items-center gap-3 bg-white text-black h-14 px-10 text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-white/90"
              >
                {slide.cta}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center bg-transparent text-white border border-white/60 h-14 px-10 text-[11px] uppercase tracking-[0.25em] font-medium hover:bg-white hover:text-black transition-colors"
              >
                Shop All
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex items-center gap-4">
          <button
            onClick={() => setI((x) => (x - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
            className="h-10 w-10 border border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-px transition-all ${idx === i ? "w-12 bg-white" : "w-6 bg-white/40"}`}
              />
            ))}
          </div>
          <button
            onClick={() => setI((x) => (x + 1) % heroSlides.length)}
            aria-label="Next slide"
            className="h-10 w-10 border border-white/40 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="ml-auto text-[11px] uppercase tracking-[0.25em] opacity-70">
            {String(i + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
