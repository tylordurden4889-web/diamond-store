import type { PaymentGateway } from "@/lib/payments";

/**
 * Koko Pay (Sri Lanka BNPL).
 * Replace with the official SDK once partnered. The mock below mirrors
 * Koko's redirect-based flow: init returns a hosted checkout URL, verify
 * confirms via their REST API.
 */
const BASE = process.env.KOKO_API_BASE ?? "https://api.kokopay.io";
const KEY = process.env.KOKO_API_KEY ?? "";
const MERCHANT = process.env.KOKO_MERCHANT_ID ?? "";

async function kokoFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": KEY,
      "X-Merchant-Id": MERCHANT,
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`Koko API error ${res.status}`);
  return res.json();
}

export const kokoPay: PaymentGateway = {
  async init(input) {
    if (!KEY) {
      return {
        reference: `koko_dev_${input.orderNumber}`,
        redirectUrl: input.successUrl,
        status: "REQUIRES_REDIRECT",
      };
    }
    const r = await kokoFetch("/v1/transactions", {
      method: "POST",
      body: JSON.stringify({
        amount: input.amount / 100,
        currency: input.currency,
        order_id: input.orderNumber,
        customer: { email: input.email, phone: input.phone },
        success_url: input.successUrl,
        cancel_url: input.cancelUrl,
      }),
    });
    return {
      reference: r.transaction_id,
      redirectUrl: r.redirect_url,
      status: "REQUIRES_REDIRECT",
    };
  },
  async verify(reference) {
    if (!KEY) return { status: "PAID", raw: { reference, note: "dev" } };
    const r = await kokoFetch(`/v1/transactions/${reference}`);
    return {
      status: r.status === "completed" ? "PAID" : r.status === "pending" ? "PENDING" : "FAILED",
      raw: r,
    };
  },
  async refund(reference, amount) {
    if (!KEY) return { ok: true, raw: { reference, amount, note: "dev" } };
    const r = await kokoFetch(`/v1/transactions/${reference}/refund`, {
      method: "POST",
      body: JSON.stringify({ amount: amount ? amount / 100 : undefined }),
    });
    return { ok: r.status === "succeeded", raw: r };
  },
};
