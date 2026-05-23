"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, setOpen, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex flex-col p-0 max-w-md w-full">
        <div className="px-6 py-5 border-b flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-[0.3em] font-medium">
            Bag ({itemCount()})
          </p>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
            <ShoppingBag className="h-12 w-12 mb-4 opacity-30" />
            <p className="font-display text-2xl mb-2">Your bag is empty</p>
            <p className="text-sm text-muted-foreground mb-6">
              Discover our latest pieces and add your favourites.
            </p>
            <Button asChild onClick={() => setOpen(false)}>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              <ul className="divide-y">
                {items.map((it) => (
                  <li key={it.variantId} className="flex gap-4 p-6">
                    <Link
                      href={`/product/${it.slug}`}
                      onClick={() => setOpen(false)}
                      className="aspect-[4/5] w-20 bg-secondary shrink-0 overflow-hidden"
                    >
                      <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${it.slug}`}
                        onClick={() => setOpen(false)}
                        className="block text-sm font-medium hover:underline"
                      >
                        {it.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-1">
                        {[it.color, it.size].filter(Boolean).join(" · ")}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border h-8">
                          <button
                            onClick={() => updateQuantity(it.variantId, it.quantity - 1)}
                            className="h-8 w-8 hover:bg-accent"
                          >
                            <Minus className="h-3 w-3 mx-auto" />
                          </button>
                          <span className="w-8 text-center text-xs">{it.quantity}</span>
                          <button
                            onClick={() => updateQuantity(it.variantId, it.quantity + 1)}
                            className="h-8 w-8 hover:bg-accent"
                          >
                            <Plus className="h-3 w-3 mx-auto" />
                          </button>
                        </div>
                        <p className="text-sm font-medium">
                          {formatPrice(it.unitPrice * it.quantity)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(it.variantId)}
                      className="opacity-50 hover:opacity-100 self-start"
                      aria-label="Remove"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="text-base font-medium">{formatPrice(subtotal())}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <Button asChild size="lg" className="w-full">
                <Link href="/checkout" onClick={() => setOpen(false)}>
                  Checkout
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full">
                <Link href="/cart" onClick={() => setOpen(false)}>
                  View Bag
                </Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
