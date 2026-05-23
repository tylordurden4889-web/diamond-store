"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice, discountPercent } from "@/lib/utils";
import { track } from "@/components/shared/analytics";
import type { Product } from "@/types";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority }: ProductCardProps) {
  const toggle = useWishlist((s) => s.toggle);
  const has = useWishlist((s) => s.has(product.id));
  const addItem = useCart((s) => s.addItem);

  const discount = discountPercent(product.price, product.compareAt);
  const isLowStock = product.variants.every((v) => v.stock <= 5);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    const variant = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
    addItem({
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      size: variant.size,
      color: variant.color,
      unitPrice: product.price,
      quantity: 1,
    });
    track.addToCart(product.id, product.price);
    toast.success("Added to bag", { description: product.name });
  }

  return (
    <Link href={`/product/${product.slug}`} className="group product-card block">
      <div className="relative aspect-[4/5] bg-secondary overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading={priority ? "eager" : "lazy"}
          className="product-img absolute inset-0 w-full h-full object-cover"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.flashSale && <Badge variant="sale">Flash Sale</Badge>}
          {discount && !product.flashSale && <Badge variant="sale">-{discount}%</Badge>}
          {product.newArrival && !discount && <Badge variant="new">New</Badge>}
          {isLowStock && <Badge variant="outline">Low Stock</Badge>}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggle(product.id);
            toast(has ? "Removed from wishlist" : "Added to wishlist");
          }}
          aria-label="Toggle wishlist"
          className={cn(
            "absolute top-3 right-3 h-9 w-9 flex items-center justify-center bg-background/80 backdrop-blur transition-all hover:bg-background",
            has && "text-red-600",
          )}
        >
          <Heart className={cn("h-4 w-4", has && "fill-current")} />
        </button>

        <motion.div
          initial={false}
          className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          <button
            onClick={quickAdd}
            className="w-full h-11 bg-foreground text-background text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-foreground/90"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Quick Add
          </button>
        </motion.div>
      </div>

      <div className="pt-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {product.category}
        </p>
        <h3 className="mt-1 text-sm font-medium leading-snug line-clamp-1">{product.name}</h3>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>

        {product.variants.some((v) => v.colorHex) && (
          <div className="mt-2.5 flex gap-1.5">
            {[...new Set(product.variants.map((v) => v.colorHex).filter(Boolean))]
              .slice(0, 5)
              .map((hex) => (
                <span
                  key={hex}
                  className="h-3 w-3 rounded-full border border-foreground/20"
                  style={{ backgroundColor: hex }}
                />
              ))}
          </div>
        )}
      </div>
    </Link>
  );
}
