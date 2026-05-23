"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, applyCoupon, couponCode, clearCoupon } = useCart();
  const [code, setCode] = useState("");

  function applyCode(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    applyCoupon(code.trim());
    toast.success(`Coupon ${code.toUpperCase()} applied`);
    setCode("");
  }

  if (!items.length) {
    return (
      <div className="container-tight py-24 text-center">
        <h1 className="font-display text-4xl md:text-5xl mb-4">Your bag is empty</h1>
        <p className="text-muted-foreground mb-8">
          Add a few pieces to your bag to get started.
        </p>
        <Button asChild size="lg">
          <Link href="/shop">Shop Now</Link>
        </Button>
      </div>
    );
  }

  const sub = subtotal();
  const discount = couponCode === "WELCOME10" ? Math.round(sub * 0.1) : 0;
  const totalEst = sub - discount;

  return (
    <div className="container-tight py-12">
      <h1 className="font-display text-4xl md:text-5xl mb-2">Shopping Bag</h1>
      <p className="text-sm text-muted-foreground mb-12">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
        <div>
          <div className="border-b border-t">
            {items.map((it) => (
              <div key={it.variantId} className="flex gap-6 py-6 border-b last:border-0">
                <Link href={`/product/${it.slug}`} className="aspect-[4/5] w-28 md:w-36 bg-secondary shrink-0 overflow-hidden">
                  <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/product/${it.slug}`} className="font-medium hover:underline">
                        {it.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">
                        {[it.color, it.size].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <p className="text-base font-medium whitespace-nowrap">
                      {formatPrice(it.unitPrice * it.quantity)}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center border h-9">
                      <button
                        onClick={() => updateQuantity(it.variantId, it.quantity - 1)}
                        className="h-9 w-9 hover:bg-accent"
                      >
                        <Minus className="h-3.5 w-3.5 mx-auto" />
                      </button>
                      <span className="w-9 text-center text-sm">{it.quantity}</span>
                      <button
                        onClick={() => updateQuantity(it.variantId, it.quantity + 1)}
                        className="h-9 w-9 hover:bg-accent"
                      >
                        <Plus className="h-3.5 w-3.5 mx-auto" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(it.variantId)}
                      className="text-xs uppercase tracking-[0.2em] underline-offset-4 hover:underline flex items-center gap-1"
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="border p-6 lg:sticky lg:top-24">
            <h2 className="text-[11px] uppercase tracking-[0.3em] font-medium mb-6">
              Order Summary
            </h2>
            <div className="space-y-3 mb-6">
              <Row label="Subtotal" value={formatPrice(sub)} />
              {discount > 0 && (
                <Row label={`Coupon (${couponCode})`} value={`- ${formatPrice(discount)}`} />
              )}
              <Row label="Shipping" value="Calculated at checkout" muted />
              <div className="border-t pt-3 flex justify-between text-base font-medium">
                <span>Estimated Total</span>
                <span>{formatPrice(totalEst)}</span>
              </div>
            </div>

            <form onSubmit={applyCode} className="mb-6 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Promo code"
                className="flex-1 h-11 border px-3 text-sm focus:outline-none focus:border-foreground"
              />
              <Button type="submit" variant="outline">Apply</Button>
            </form>
            {couponCode && (
              <button
                onClick={clearCoupon}
                className="text-xs underline underline-offset-4 mb-4"
              >
                Remove coupon
              </button>
            )}

            <Button asChild size="lg" className="w-full mb-3">
              <Link href="/checkout">Checkout</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full">
              <Link href="/shop">Continue Shopping</Link>
            </Button>

            <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground text-center">
              Secure checkout · COD available
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex justify-between text-sm">
      <span className={muted ? "text-muted-foreground" : ""}>{label}</span>
      <span className={muted ? "text-muted-foreground" : ""}>{value}</span>
    </div>
  );
}
