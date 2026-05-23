"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Colombo & Gampaha: 1-2 business days. Other major cities: 2-3 days. Outstation areas: 3-7 days. Full ETA shown at checkout based on your district.",
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes, COD is available for orders under LKR 50,000 in eligible districts (most of the country). Eligibility is shown automatically at checkout.",
  },
  {
    q: "What payment methods do you accept?",
    a: "Visa, Mastercard, Amex, Koko Pay (3 installments), MintPay (4 installments), Payzy wallet, and Cash on Delivery.",
  },
  {
    q: "What is your return policy?",
    a: "Free returns within 14 days. Items must be unworn, unwashed, and in original packaging with tags attached. Sale items are exchange-only.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we ship within Sri Lanka only. International shipping launches Q3 2026 — sign up for our newsletter for early access.",
  },
  {
    q: "How do I track my order?",
    a: "You'll receive an email and WhatsApp with a tracking link as soon as your order ships. You can also view all orders in your account dashboard.",
  },
  {
    q: "How do I find my size?",
    a: "Each product page has a detailed size guide with measurements. If you're between sizes, our team is happy to help — message us on WhatsApp.",
  },
  {
    q: "Do you offer alterations?",
    a: "Complimentary basic alterations on full-priced suits and trousers in Colombo. Contact us before purchase to coordinate.",
  },
  {
    q: "Are gift cards available?",
    a: "Yes — digital gift cards from LKR 5,000 to LKR 100,000 are available, redeemable online.",
  },
];

export const dynamic = "force-static";

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="container-tight py-12 lg:py-20 max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Help Centre</p>
      <h1 className="font-display text-4xl md:text-6xl mb-12">Frequently asked questions</h1>

      <div className="border-t">
        {faqs.map((f, i) => (
          <div key={i} className="border-b">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full py-6 flex items-start justify-between text-left gap-6"
            >
              <span className="font-medium text-base md:text-lg pr-4">{f.q}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 mt-1 shrink-0 transition-transform",
                  open === i && "rotate-180",
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-muted-foreground leading-relaxed pr-12">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center border-t pt-12">
        <p className="font-display text-2xl mb-3">Still have questions?</p>
        <p className="text-sm text-muted-foreground mb-6">
          Our concierge team responds within a few hours.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center bg-foreground text-background h-12 px-10 text-[11px] uppercase tracking-[0.25em]"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}
