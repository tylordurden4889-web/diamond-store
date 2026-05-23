"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { Sheet, SheetContent, SheetHeader, SheetTrigger } from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const GENDERS = [
  { v: "MEN", l: "Men" },
  { v: "WOMEN", l: "Women" },
  { v: "UNISEX", l: "Unisex" },
];

export function ShopView({
  products,
  title,
  eyebrow,
  description,
  heroImage,
}: {
  products: Product[];
  title: string;
  eyebrow?: string;
  description?: string;
  heroImage?: string;
}) {
  const [sort, setSort] = useState("featured");
  const [sizes, setSizes] = useState<string[]>([]);
  const [genders, setGenders] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(15_000_000);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  const allColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) =>
      p.variants.forEach((v) => v.color && set.add(v.color)),
    );
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (sizes.length) list = list.filter((p) => p.variants.some((v) => v.size && sizes.includes(v.size)));
    if (genders.length) list = list.filter((p) => genders.includes(p.gender));
    if (colors.length) list = list.filter((p) => p.variants.some((v) => v.color && colors.includes(v.color)));
    list = list.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      case "bestseller":
        list.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, sizes, genders, colors, maxPrice, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function clearAll() {
    setSizes([]);
    setGenders([]);
    setColors([]);
    setMaxPrice(15_000_000);
  }

  const Filters = (
    <div className="space-y-8 p-6 lg:p-0">
      <FilterGroup title="Gender">
        <div className="space-y-2">
          {GENDERS.map((g) => (
            <Toggle
              key={g.v}
              checked={genders.includes(g.v)}
              onChange={() =>
                setGenders((p) => (p.includes(g.v) ? p.filter((x) => x !== g.v) : [...p, g.v]))
              }
              label={g.l}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() =>
                setSizes((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))
              }
              className={cn(
                "h-10 min-w-[2.5rem] px-3 border text-xs",
                sizes.includes(s)
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/30 hover:border-foreground",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Color">
        <div className="space-y-2">
          {allColors.map((c) => (
            <Toggle
              key={c}
              checked={colors.includes(c)}
              onChange={() =>
                setColors((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]))
              }
              label={c}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Max Price">
        <input
          type="range"
          min={500_000}
          max={15_000_000}
          step={100_000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-foreground"
        />
        <p className="mt-2 text-sm">{formatPrice(maxPrice)}</p>
      </FilterGroup>

      <button
        onClick={clearAll}
        className="text-[11px] uppercase tracking-[0.25em] underline underline-offset-4"
      >
        Clear all
      </button>
    </div>
  );

  return (
    <div>
      {heroImage ? (
        <section className="relative h-[40vh] min-h-[280px] overflow-hidden bg-foreground">
          <img src={heroImage} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative h-full container-tight flex flex-col justify-end pb-10 text-white">
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-[0.3em] opacity-90 mb-2">{eyebrow}</p>
            )}
            <h1 className="heading-display text-5xl md:text-7xl">{title}</h1>
            {description && (
              <p className="mt-3 max-w-xl text-white/85 text-base">{description}</p>
            )}
          </div>
        </section>
      ) : (
        <section className="container-tight pt-12 pb-6">
          {eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="heading-display text-5xl md:text-7xl">{title}</h1>
          {description && (
            <p className="mt-3 max-w-xl text-muted-foreground text-base">{description}</p>
          )}
        </section>
      )}

      <div className="container-tight py-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12">
        <aside className="hidden lg:block">{Filters}</aside>

        <div>
          <div className="flex items-center justify-between mb-8 pb-4 border-b">
            <p className="text-xs text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="overflow-y-auto">
                  <SheetHeader>
                    <p className="text-[11px] uppercase tracking-[0.3em]">Filter</p>
                  </SheetHeader>
                  {Filters}
                </SheetContent>
              </Sheet>

              <Select value={sort} onValueChange={(v) => setSort(v)}>
                <SelectTrigger className="w-[180px] h-10 border border-input px-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="bestseller">Best Sellers</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <ActiveFilterPills
            sizes={sizes}
            colors={colors}
            genders={genders}
            onClearSize={(s) => setSizes((p) => p.filter((x) => x !== s))}
            onClearColor={(c) => setColors((p) => p.filter((x) => x !== c))}
            onClearGender={(g) => setGenders((p) => p.filter((x) => x !== g))}
          />

          <motion.div layout>
            <ProductGrid products={visible} />
          </motion.div>

          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    "h-9 w-9 text-xs",
                    safePage === i + 1
                      ? "bg-foreground text-background"
                      : "border border-input hover:bg-accent",
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[11px] uppercase tracking-[0.3em] mb-4 font-medium">{title}</h4>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer text-sm">
      <span
        onClick={onChange}
        className={cn(
          "h-4 w-4 border border-foreground/40 flex items-center justify-center",
          checked && "bg-foreground border-foreground",
        )}
      >
        {checked && <span className="text-background text-[10px] leading-none">✓</span>}
      </span>
      {label}
    </label>
  );
}

function ActiveFilterPills({
  sizes,
  colors,
  genders,
  onClearSize,
  onClearColor,
  onClearGender,
}: {
  sizes: string[];
  colors: string[];
  genders: string[];
  onClearSize: (s: string) => void;
  onClearColor: (c: string) => void;
  onClearGender: (g: string) => void;
}) {
  if (!sizes.length && !colors.length && !genders.length) return null;
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {genders.map((g) => (
        <Pill key={g} onClear={() => onClearGender(g)}>{g.charAt(0) + g.slice(1).toLowerCase()}</Pill>
      ))}
      {sizes.map((s) => (
        <Pill key={s} onClear={() => onClearSize(s)}>Size {s}</Pill>
      ))}
      {colors.map((c) => (
        <Pill key={c} onClear={() => onClearColor(c)}>{c}</Pill>
      ))}
    </div>
  );
}

function Pill({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs">
      {children}
      <button onClick={onClear} aria-label="Remove" className="opacity-60 hover:opacity-100">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
