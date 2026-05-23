import type { PaymentGateway } from "@/lib/payments";

const BASE = process.env.PAYZY_API_BASE ?? "https://api.payzy.lk";
const KEY = process.env.PAYZY_API_KEY ?? "";
const MERCHANT = process.env.PAYZY_MERCHANT_ID ?? "";

async function pz(path: string, init?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Api-Key": KEY,
      "X-Merchant": MERCHANT,
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`Payzy API error ${res.status}`);
  return res.json();
}

/** Payzy (Sri Lanka local wallet). */
export const payzy: PaymentGateway = {
  async init(input) {
    if (!KEY) {
      return {
        reference: `payzy_dev_${input.orderNumber}`,
        redirectUrl: input.successUrl,
        status: "REQUIRES_REDIRECT",
      };
    }
    const r = await pz("/payments", {
      method: "POST",
      body: JSON.stringify({
        amount_cents: input.amount,
        currency: input.currency,
        order_ref: input.orderNumber,
        email: input.email,
        phone: input.phone,
        return_url: input.successUrl,
        cancel_url: input.cancelUrl,
      }),
    });
    return {
      reference: r.payment_id,
      redirectUrl: r.payment_url,
      status: "REQUIRES_REDIRECT",
    };
  },
  async verify(reference) {
    if (!KEY) return { status: "PAID", raw: { reference, note: "dev" } };
    const r = await pz(`/payments/${reference}`);
    return {
      status: r.state === "paid" ? "PAID" : r.state === "pending" ? "PENDING" : "FAILED",
      raw: r,
    };
  },
  async refund(reference, amount) {
    if (!KEY) return { ok: true, raw: { reference, amount, note: "dev" } };
    const r = await pz(`/payments/${reference}/refund`, {
      method: "POST",
      body: JSON.stringify({ amount_cents: amount }),
    });
    return { ok: r.refunded === true, raw: r };
  },
};
