"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Welcome to MAISON.", {
        description: "Check your inbox for 10% off your first order.",
      });
      setEmail("");
    } catch {
      toast.error("Subscription failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md border-b border-background/40">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex-1 bg-transparent py-3 text-sm placeholder:text-background/50 focus:outline-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 px-2 text-[11px] uppercase tracking-[0.25em] hover:opacity-80 disabled:opacity-50"
      >
        {loading ? "..." : "Subscribe"}
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
