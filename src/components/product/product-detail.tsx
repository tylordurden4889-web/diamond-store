"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  ShoppingBag,
  Share2,
  Truck,
  RotateCcw,
  ShieldCheck,
  Star,
  Minus,
  Plus,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductCard } from "@/components/product/product-card";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useRecentlyViewed } from "@/store/recently-viewed";
import { track } from "@/components/shared/analytics";
import { cn, formatPrice, discountPercent } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { toast } from "sonner";
import type { Product } from "@/types";

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const sizes = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.size).filter(Boolean) as string[])),
    [product],
  );
  const colors = useMemo(() => {
    const seen = new Set<string>();
    const out: { color: string; hex: string }[] = [];
    product.variants.forEach((v) => {
      if (v.color && !seen.has(v.color)) {
        seen.add(v.color);
        out.push({ color: v.color, hex: v.colorHex ?? "#ddd" });
      }
    });
    return out;
  }, [product]);

  const [size, setSize] = useState<string | undefined>(sizes[0]);
  const [color, setColor] = useState<string | undefined>(colors[0]?.color);
  const [qty, setQty] = useState(1);

  const variant =
    product.variants.find((v) => v.size === size && v.color === color) ??
    product.variants.find((v) => v.size === size || v.color === color) ??
    product.variants[0];

  const lowStock = variant.stock > 0 && variant.stock <= 5;
  const outOfStock = variant.stock === 0;
  const discount = discountPercent(product.price, product.compareAt);

  const addItem = useCart((s) => s.addItem);
  const toggle = useWishlist((s) => s.toggle);
  const wished = useWishlist((s) => s.has(product.id));
  const addRecent = useRecentlyViewed((s) => s.add);

  useEffect(() => {
    addRecent(product.id);
    track.viewItem(product.id, product.name, product.price);
  }, [product.id, product.name, product.price, addRecent]);

  function handleAdd(buyNow = false) {
    if (sizes.length && !size) return toast.error("Please select a size");
    if (colors.length && !color) return toast.error("Please select a color");
    if (outOfStock) return toast.error("Out of stock");

    addItem({
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      size,
      color,
      unitPrice: product.price,
      quantity: qty,
    });
    track.addToCart(product.id, product.price * qty);
    toast.success("Added to bag", { description: product.name });
    if (buyNow) {
      window.location.href = "/checkout";
    }
  }

  function share() {
    const url = `${siteConfig.url}/product/${product.slug}`;
    if (navigator.share) {
      navigator.share({ title: product.name, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Link copied");
    }
  }

  const whatsappOrder = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to order:\n${product.name} (${size ?? ""} ${color ?? ""})\n${siteConfig.url}/product/${product.slug}`,
  )}`;

  return (
    <div>
      <div className="container-tight pt-6 pb-4 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop/${product.categorySlug}`} className="hover:text-foreground">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </div>

      <div className="container-tight grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 pb-16">
        <ProductGallery images={product.images} name={product.name} />

        <div className="lg:sticky lg:top-24 self-start max-w-md">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
            {product.collection ?? product.category} · SKU {product.sku}
          </p>
          <h1 className="font-display text-3xl md:text-4xl tracking-tight mb-3">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.round(product.rating)
                      ? "fill-foreground text-foreground"
                      : "text-muted-foreground/30",
                  )}
                />
              ))}
            </div>
            <a href="#reviews" className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline">
              {product.rating.toFixed(1)} · {product.ratingCount} reviews
            </a>
          </div>

          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAt)}
                </span>
                <Badge variant="sale">-{discount}%</Badge>
              </>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-6">
            Tax included. Shipping calculated at checkout.
          </p>

          {colors.length > 0 && (
            <div className="mb-6">
              <p className="text-[11px] uppercase tracking-[0.25em] mb-3">
                Color: <span className="text-muted-foreground">{color}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c.color}
                    onClick={() => setColor(c.color)}
                    aria-label={c.color}
                    className={cn(
                      "h-9 w-9 border rounded-full p-1 transition-all",
                      color === c.color ? "border-foreground" : "border-foreground/20 hover:border-foreground/60",
                    )}
                  >
                    <span
                      className="block h-full w-full rounded-full"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] uppercase tracking-[0.25em]">
                  Size: <span className="text-muted-foreground">{size}</span>
                </p>
                <Link href="/size-guide" className="text-[11px] underline underline-offset-4">
                  Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => {
                  const v = product.variants.find((x) => x.size === s && (!color || x.color === color));
                  const dis = !v || v.stock === 0;
                  return (
                    <button
                      key={s}
                      onClick={() => !dis && setSize(s)}
                      disabled={dis}
                      className={cn(
                        "h-11 min-w-[3rem] px-3 border text-sm transition-colors",
                        size === s
                          ? "bg-foreground text-background border-foreground"
                          : "border-foreground/30 hover:border-foreground",
                        dis && "opacity-30 line-through cursor-not-allowed",
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(lowStock || outOfStock) && (
            <p className={cn("text-xs mb-4", outOfStock ? "text-destructive" : "text-amber-600")}>
              {outOfStock ? "Out of stock" : `Only ${variant.stock} left in stock - order soon`}
            </p>
          )}

          <div className="mb-4 flex items-center gap-3">
            <p className="text-[11px] uppercase tracking-[0.25em]">Quantity</p>
            <div className="inline-flex items-center border">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="h-10 w-10 hover:bg-accent"
              >
                <Minus className="h-3.5 w-3.5 mx-auto" />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(variant.stock || 99, q + 1))}
                className="h-10 w-10 hover:bg-accent"
              >
                <Plus className="h-3.5 w-3.5 mx-auto" />
              </button>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <Button
              size="lg"
              onClick={() => handleAdd(false)}
              disabled={outOfStock}
              className="w-full"
            >
              <ShoppingBag className="h-4 w-4" />
              {outOfStock ? "Out of Stock" : "Add to Bag"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleAdd(true)}
              disabled={outOfStock}
              className="w-full"
            >
              Buy Now
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  toggle(product.id);
                  toast(wished ? "Removed from wishlist" : "Added to wishlist");
                }}
                className={cn(
                  "h-11 border flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-colors hover:bg-accent",
                  wished && "text-red-600 border-red-600/30",
                )}
              >
                <Heart className={cn("h-4 w-4", wished && "fill-current")} />
                {wished ? "Saved" : "Save"}
              </button>
              <button
                onClick={share}
                className="h-11 border flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] hover:bg-accent"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>
            <a
              href={whatsappOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 w-full border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-colors"
            >
              Order via WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3 text-[10px] uppercase tracking-[0.2em] py-6 border-y mb-6">
            <div className="flex flex-col items-center text-center gap-1.5">
              <Truck className="h-4 w-4" />
              Free shipping
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <RotateCcw className="h-4 w-4" />
              14-day returns
            </div>
            <div className="flex flex-col items-center text-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Authentic
            </div>
          </div>

          <Accordion title="Description" defaultOpen>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          </Accordion>
          {product.material && (
            <Accordion title="Material & Fabric">
              <p className="text-sm leading-relaxed text-muted-foreground">{product.material}</p>
            </Accordion>
          )}
          {product.careInfo && (
            <Accordion title="Care Instructions">
              <p className="text-sm leading-relaxed text-muted-foreground">{product.careInfo}</p>
            </Accordion>
          )}
          <Accordion title="Shipping & Returns">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Free standard shipping on orders over LKR 25,000. Same-day delivery available in
              Colombo and Gampaha. Cash on Delivery accepted islandwide. Returns accepted within 14
              days in original condition.
            </p>
          </Accordion>
        </div>
      </div>

      {/* Reviews */}
      <section id="reviews" className="container-tight py-12 border-t">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-display text-3xl mb-4">Reviews</h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl font-medium">{product.rating.toFixed(1)}</span>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < Math.round(product.rating)
                        ? "fill-foreground text-foreground"
                        : "text-muted-foreground/30",
                    )}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{product.ratingCount} reviews</p>
          </div>
          <div className="md:col-span-2 space-y-6">
            {[
              { name: "Tharindu W.", rating: 5, body: "Quality is unreal. The fit and feel is exactly what the description promised." },
              { name: "Anjalee K.", rating: 5, body: "Worth every rupee. The fabric drapes perfectly and the construction is impeccable." },
              { name: "Ravindu S.", rating: 4, body: "Beautiful piece. Sizing runs slightly large - I sized down and it fits perfectly." },
            ].map((r, i) => (
              <div key={i} className="pb-6 border-b last:border-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium">{r.name}</p>
                  <span className="text-muted-foreground text-xs">· Verified Buyer</span>
                </div>
                <div className="flex mb-2">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-foreground text-foreground" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-tight py-16 border-t">
          <h3 className="font-display text-3xl md:text-4xl mb-10">You may also like</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] font-medium"
      >
        {title}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
