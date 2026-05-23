"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { siteConfig } from "@/lib/site";

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const links = [
    { name: "New Arrivals", href: "/shop?sort=newest" },
    { name: "Best Sellers", href: "/shop?sort=bestseller" },
    { name: "Sale", href: "/shop?sale=true" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 bottom-0 z-50 w-[85vw] max-w-sm bg-background lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b">
              <span className="font-display text-xl tracking-[0.3em]">MAISON</span>
              <button onClick={onClose} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              <div className="px-6 mb-6">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-3 border-b border-border/50 group"
                  >
                    <span className="font-display text-2xl">{l.name}</span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>

              <div className="px-6 mb-6">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Shop by Category
                </p>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/shop/${c.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    {c.name}
                    <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                ))}
              </div>

              <div className="px-6 mt-8">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                  Account
                </p>
                <Link href="/sign-in" onClick={onClose} className="block py-2 text-sm">
                  Sign In
                </Link>
                <Link href="/account" onClick={onClose} className="block py-2 text-sm">
                  My Account
                </Link>
                <Link href="/account/orders" onClick={onClose} className="block py-2 text-sm">
                  Order Tracking
                </Link>
                <Link href="/wishlist" onClick={onClose} className="block py-2 text-sm">
                  Wishlist
                </Link>
              </div>
            </div>

            <div className="border-t px-6 py-5 text-xs text-muted-foreground space-y-1">
              <p>{siteConfig.email}</p>
              <p>{siteConfig.phone}</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
