"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PROVINCES,
  getDistrictsByProvince,
  calculateShipping,
  isCODEligible,
  estimatedDelivery,
} from "@/lib/srilanka";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { track } from "@/components/shared/analytics";
import { toast } from "sonner";

const PAYMENT_METHODS = [
  { id: "CARD", label: "Credit / Debit Card", desc: "Visa, Mastercard, Amex" },
  { id: "KOKO", label: "Koko Pay", desc: "Buy now, pay later in 3 installments" },
  { id: "MINTPAY", label: "MintPay", desc: "Split into 4 interest-free payments" },
  { id: "PAYZY", label: "Payzy", desc: "Local Sri Lankan wallet" },
  { id: "COD", label: "Cash on Delivery", desc: "Pay when your order arrives" },
];

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, couponCode, clear } = useCart();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);
  useEffect(() => {
    if (hydrated && items.length === 0) router.replace("/cart");
  }, [hydrated, items.length, router]);

  const [form, setForm] = useState({
    email: "",
    fullName: "",
    phone: "",
    whatsapp: "",
    line1: "",
    line2: "",
    city: "",
    province: "",
    district: "",
    postalCode: "",
    notes: "",
  });
  const [payment, setPayment] = useState("CARD");
  const [submitting, setSubmitting] = useState(false);

  const districts = useMemo(() => getDistrictsByProvince(form.province), [form.province]);
  const sub = subtotal();
  const discount = couponCode === "WELCOME10" ? Math.round(sub * 0.1) : 0;
  const subtotalAfterDiscount = sub - discount;
  const shipping = form.province && form.district
    ? calculateShipping(form.province, form.district, subtotalAfterDiscount)
    : 0;
  const tax = 0; // VAT can be added per regulation; LKR already inclusive in retail
  const total = subtotalAfterDiscount + shipping + tax;
  const codAvailable = form.province && form.district
    ? isCODEligible(form.province, form.district, subtotalAfterDiscount)
    : true;
  const eta = form.province && form.district ? estimatedDelivery(form.province, form.district) : null;

  useEffect(() => {
    if (hydrated && total) track.beginCheckout(total);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (payment === "COD" && !codAvailable) {
      toast.error("COD not available for this district / order amount");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          paymentMethod: payment,
          items,
          subtotal: sub,
          discount,
          shipping,
          tax,
          total,
          couponCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Checkout failed");
      track.purchase(data.orderNumber, total);
      clear();
      router.replace(`/order/${data.orderNumber}?placed=1`);
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (!hydrated || items.length === 0) return null;

  return (
    <div className="container-tight py-10">
      <div className="mb-10 flex items-center justify-between flex-wrap gap-4">
        <h1 className="font-display text-4xl md:text-5xl">Checkout</h1>
        <Link href="/" className="font-display text-xl tracking-[0.3em] hidden md:block">MAISON</Link>
      </div>

      <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16">
        <div className="space-y-12">
          {/* Contact */}
          <Section title="Contact" step="01">
            <div className="grid grid-cols-1 gap-6">
              <Field label="Email">
                <Input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </Field>
            </div>
          </Section>

          {/* Shipping */}
          <Section title="Shipping Address" step="02">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Full name" full>
                <Input required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
              </Field>
              <Field label="Phone">
                <Input required type="tel" placeholder="+94 77 ..." value={form.phone} onChange={(e) => update("phone", e.target.value)} />
              </Field>
              <Field label="WhatsApp (optional)">
                <Input type="tel" placeholder="+94 77 ..." value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} />
              </Field>
              <Field label="Address line 1" full>
                <Input required value={form.line1} onChange={(e) => update("line1", e.target.value)} />
              </Field>
              <Field label="Address line 2 (optional)" full>
                <Input value={form.line2} onChange={(e) => update("line2", e.target.value)} />
              </Field>
              <Field label="City">
                <Input required value={form.city} onChange={(e) => update("city", e.target.value)} />
              </Field>
              <Field label="Postal code">
                <Input required value={form.postalCode} onChange={(e) => update("postalCode", e.target.value)} />
              </Field>
              <Field label="Province">
                <Select
                  value={form.province}
                  onValueChange={(v) => {
                    update("province", v);
                    update("district", "");
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select province" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROVINCES.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="District">
                <Select value={form.district} onValueChange={(v) => update("district", v)} disabled={!form.province}>
                  <SelectTrigger>
                    <SelectValue placeholder={form.province ? "Select district" : "Choose province first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((d) => (
                      <SelectItem key={d.name} value={d.name}>
                        {d.name} · {formatPrice(d.fee)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Delivery notes (optional)" full>
                <Textarea
                  rows={2}
                  placeholder="Apartment, landmark, gate code, preferred delivery time..."
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                />
              </Field>
              {eta && (
                <p className="md:col-span-2 text-xs text-muted-foreground -mt-2">
                  Estimated delivery: <span className="text-foreground font-medium">{eta}</span>
                </p>
              )}
            </div>
          </Section>

          {/* Payment */}
          <Section title="Payment" step="03">
            <div className="space-y-3">
              {PAYMENT_METHODS.map((m) => {
                const disabled = m.id === "COD" && !codAvailable;
                return (
                  <label
                    key={m.id}
                    className={cn(
                      "flex items-center gap-4 border p-4 cursor-pointer transition-colors",
                      payment === m.id ? "border-foreground bg-accent/30" : "border-border hover:border-foreground/40",
                      disabled && "opacity-40 cursor-not-allowed",
                    )}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={m.id}
                      checked={payment === m.id}
                      onChange={() => !disabled && setPayment(m.id)}
                      disabled={disabled}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        "h-5 w-5 rounded-full border flex items-center justify-center",
                        payment === m.id ? "border-foreground" : "border-foreground/40",
                      )}
                    >
                      {payment === m.id && <span className="h-2.5 w-2.5 rounded-full bg-foreground" />}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{m.label}</p>
                      <p className="text-xs text-muted-foreground">{m.desc}</p>
                    </div>
                  </label>
                );
              })}
              {!codAvailable && form.province && (
                <p className="text-xs text-amber-600">
                  COD is unavailable for {form.district} or your current order amount.
                </p>
              )}
            </div>
          </Section>

          <div className="hidden lg:block">
            <Button type="submit" size="lg" disabled={submitting} className="w-full">
              <Lock className="h-3.5 w-3.5" />
              {submitting ? "Placing order..." : `Place Order · ${formatPrice(total)}`}
            </Button>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 self-start">
          <div className="border p-6">
            <h2 className="text-[11px] uppercase tracking-[0.3em] font-medium mb-5">
              Order Summary
            </h2>
            <ul className="divide-y -mx-2 mb-5">
              {items.map((it) => (
                <li key={it.variantId} className="flex gap-3 px-2 py-3">
                  <div className="relative aspect-[4/5] w-14 bg-secondary shrink-0 overflow-hidden">
                    <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                    <span className="absolute -top-1 -right-1 bg-foreground text-background text-[10px] h-5 w-5 flex items-center justify-center rounded-full">
                      {it.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 text-xs">
                    <p className="font-medium truncate">{it.name}</p>
                    <p className="text-muted-foreground">
                      {[it.color, it.size].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                  <p className="text-xs font-medium">
                    {formatPrice(it.unitPrice * it.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-sm pb-4 border-b">
              <Row label="Subtotal" value={formatPrice(sub)} />
              {discount > 0 && <Row label={`Coupon (${couponCode})`} value={`- ${formatPrice(discount)}`} />}
              <Row
                label="Shipping"
                value={shipping === 0 ? "Free" : formatPrice(shipping)}
                muted={!form.district}
              />
              <Row label="Tax" value={tax === 0 ? "Included" : formatPrice(tax)} muted />
            </div>
            <div className="flex justify-between pt-4 text-lg font-medium">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            {shipping === 0 && form.district && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-700"
              >
                <Check className="h-3.5 w-3.5" /> You qualified for free shipping
              </motion.p>
            )}
          </div>

          <div className="lg:hidden mt-4">
            <Button type="submit" size="lg" disabled={submitting} className="w-full">
              <Lock className="h-3.5 w-3.5" />
              {submitting ? "Placing order..." : `Place Order · ${formatPrice(total)}`}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, step, children }: { title: string; step: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-6 flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground tabular-nums">
          {step}
        </span>
        <span className="h-px flex-1 bg-border" />
        <h2 className="text-[11px] uppercase tracking-[0.3em] font-medium">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={cn("space-y-1.5", full && "md:col-span-2")}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className={muted ? "text-muted-foreground" : ""}>{label}</span>
      <span className={muted ? "text-muted-foreground" : ""}>{value}</span>
    </div>
  );
}
