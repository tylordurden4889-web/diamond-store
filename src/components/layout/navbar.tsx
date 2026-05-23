"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, ShoppingBag, User, Heart, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { MobileNav } from "@/components/layout/mobile-nav";

const mainLinks = [
  { name: "Men", href: "/shop/mens" },
  { name: "Women", href: "/shop/womens" },
  { name: "Streetwear", href: "/shop/streetwear" },
  { name: "Shoes", href: "/shop/shoes" },
  { name: "Bags", href: "/shop/bags" },
  { name: "Watches", href: "/shop/watches" },
  { name: "Sale", href: "/shop?sale=true" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCart((s) => s.itemCount());
  const setCartOpen = useCart((s) => s.setOpen);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-border"
            : "bg-background border-b border-transparent",
        )}
      >
        <div className="container-tight flex h-16 lg:h-20 items-center justify-between gap-6">
          <button
            className="lg:hidden -ml-2 p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="font-display text-2xl tracking-[0.3em] font-medium select-none">
            MAISON
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {mainLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="luxe-link text-[11px] uppercase tracking-[0.25em] font-medium"
              >
                {l.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 hover:opacity-70 transition-opacity"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 hover:opacity-70 transition-opacity hidden sm:inline-flex"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-2 hover:opacity-70 transition-opacity hidden sm:inline-flex"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="p-2 hover:opacity-70 transition-opacity"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Cart"
              className="relative p-2 hover:opacity-70 transition-opacity"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0 -right-0 bg-foreground text-background h-4 w-4 text-[9px] font-medium flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const results =
    q.length > 1
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(q.toLowerCase()) ||
              p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase())) ||
              p.category.toLowerCase().includes(q.toLowerCase()),
          )
          .slice(0, 6)
      : [];

  const trending = ["Wool overcoat", "Silk dress", "Heavyweight hoodie", "Sneakers"];

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => document.getElementById("search-input")?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background"
        >
          <div className="container-tight pt-8 lg:pt-12">
            <div className="flex items-center justify-between mb-8">
              <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                Search
              </span>
              <button
                onClick={onClose}
                className="text-[11px] uppercase tracking-[0.25em] hover:opacity-70"
              >
                Close
              </button>
            </div>
            <input
              id="search-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full bg-transparent text-3xl md:text-5xl lg:text-6xl font-display border-b border-foreground/30 pb-4 focus:outline-none focus:border-foreground placeholder:text-muted-foreground/40"
            />

            {results.length > 0 ? (
              <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/product/${p.slug}`}
                    onClick={onClose}
                    className="group"
                  >
                    <div className="aspect-[4/5] bg-secondary overflow-hidden mb-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h4 className="text-sm font-medium">{p.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{p.category}</p>
                  </Link>
                ))}
              </div>
            ) : q.length === 0 ? (
              <div className="mt-12">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                  Trending Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {trending.map((t) => (
                    <button
                      key={t}
                      onClick={() => setQ(t)}
                      className="px-4 py-2 border border-foreground/30 text-sm hover:bg-foreground hover:text-background transition-colors"
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
                  {categories.slice(0, 5).map((c) => (
                    <Link
                      key={c.id}
                      href={`/shop/${c.slug}`}
                      onClick={onClose}
                      className="group block"
                    >
                      <div className="aspect-[3/4] bg-secondary overflow-hidden mb-2">
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.2em]">{c.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-12 text-muted-foreground">No products match your search.</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
