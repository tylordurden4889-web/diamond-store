"use client";

import { motion } from "framer-motion";

const messages = [
  "Free islandwide shipping on orders over LKR 25,000",
  "New Winter '26 collection now live",
  "COD available across Sri Lanka",
  "Same-day delivery in Colombo & Gampaha",
];

export function AnnouncementBar() {
  return (
    <div className="bg-foreground text-background overflow-hidden">
      <div className="container-tight flex h-9 items-center justify-center">
        <motion.div
          className="flex gap-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          {[...messages, ...messages, ...messages].map((m, i) => (
            <span
              key={i}
              className="text-[11px] uppercase tracking-[0.25em] whitespace-nowrap opacity-90"
            >
              {m}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
