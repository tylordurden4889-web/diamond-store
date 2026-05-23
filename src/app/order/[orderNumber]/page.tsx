"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Check, Package, Truck, Home as HomeIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function OrderTrackingPage() {
  const params = useParams<{ orderNumber: string }>();
  const search = useSearchParams();
  const placed = search.get("placed") === "1";

  // mock tracking timeline; in production fetch GET /api/orders/:orderNumber
  const [step, setStep] = useState(placed ? 0 : 2);
  useEffect(() => {
    if (placed) {
      const t = setInterval(() => setStep((s) => Math.min(3, s + 1)), 0); // freeze at step 0
      return () => clearInterval(t);
    }
  }, [placed]);

  const steps = [
    { icon: Check, title: "Order placed", desc: "We've received your order" },
    { icon: Package, title: "Packed", desc: "Your order is being prepared" },
    { icon: Truck, title: "Shipped", desc: "On the way" },
    { icon: HomeIcon, title: "Delivered", desc: "Enjoy your purchase" },
  ];

  return (
    <div className="container-tight py-16 max-w-2xl">
      {placed && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mx-auto h-16 w-16 rounded-full bg-foreground text-background flex items-center justify-center mb-6"
        >
          <Check className="h-7 w-7" />
        </motion.div>
      )}
      <h1 className="font-display text-4xl md:text-5xl text-center">
        {placed ? "Thank you for your order" : "Order Tracking"}
      </h1>
      <p className="mt-3 text-center text-muted-foreground">
        Order <span className="font-mono">{params.orderNumber}</span>
      </p>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {placed
          ? "A confirmation email and WhatsApp message have been sent. We'll notify you when your order ships."
          : "Track your order status below."}
      </p>

      <div className="mt-12 border p-6 md:p-8">
        <ol className="relative">
          {steps.map((s, i) => {
            const done = i <= step;
            return (
              <li key={s.title} className="flex gap-4 pb-8 last:pb-0 relative">
                {i < steps.length - 1 && (
                  <div
                    className={`absolute left-5 top-10 bottom-0 w-px ${done ? "bg-foreground" : "bg-border"}`}
                  />
                )}
                <div
                  className={`relative h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                    done ? "bg-foreground text-background" : "border bg-background"
                  }`}
                >
                  <s.icon className="h-4 w-4" />
                </div>
                <div className="pt-1.5">
                  <p className="text-sm font-medium">{s.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3">
        <Button asChild variant="outline">
          <Link href="/account/orders">My Orders</Link>
        </Button>
        <Button asChild>
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}
