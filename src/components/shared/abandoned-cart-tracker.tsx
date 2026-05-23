"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

/**
 * Captures abandoned carts when the user has items but hasn't checked out
 * after `IDLE_MS`. Stores the cart server-side so the cron at
 * /api/abandoned-cart (GET) can email recovery links.
 *
 * Requires the user to have entered an email at any point (newsletter,
 * sign-in, etc.) — we read it from localStorage if present.
 */
const IDLE_MS = 1000 * 60 * 30; // 30 minutes

export function AbandonedCartTracker() {
  const items = useCart((s) => s.items);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (items.length === 0) return;

    const email = localStorage.getItem("maison-email");
    if (!email) return;

    const t = setTimeout(() => {
      fetch("/api/abandoned-cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, cart: items }),
        keepalive: true,
      }).catch(() => null);
    }, IDLE_MS);

    return () => clearTimeout(t);
  }, [items]);

  return null;
}
