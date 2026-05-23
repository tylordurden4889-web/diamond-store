import type { PaymentGateway } from "@/lib/payments";

const BASE = process.env.MINTPAY_API_BASE ?? "https://api.mintpay.lk";
const KEY = process.env.MINTPAY_API_KEY ?? "";
const MERCHANT = process.env.MINTPAY_MERCHANT_ID ?? "";

async function mp(path: string, init?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KEY}`,
      "X-Merchant-Id": MERCHANT,
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`MintPay API error ${res.status}`);
  return res.json();
}

/** MintPay (Sri Lanka — split into 4 payments). */
export const mintPay: PaymentGateway = {
  async init(input) {
    if (!KEY) {
      return {
        reference: `mintpay_dev_${input.orderNumber}`,
        redirectUrl: input.successUrl,
        status: "REQUIRES_REDIRECT",
      };
    }
    const r = await mp("/checkout/sessions", {
      method: "POST",
      body: JSON.stringify({
        amount: input.amount / 100,
        currency: input.currency,
        reference: input.orderNumber,
        customer_email: input.email,
        customer_phone: input.phone,
        success_url: input.successUrl,
        cancel_url: input.cancelUrl,
        installments: 4,
      }),
    });
    return {
      reference: r.session_id,
      redirectUrl: r.checkout_url,
      status: "REQUIRES_REDIRECT",
    };
  },
  async verify(reference) {
    if (!KEY) return { status: "PAID", raw: { reference, note: "dev" } };
    const r = await mp(`/checkout/sessions/${reference}`);
    return {
      status: r.status === "paid" ? "PAID" : r.status === "pending" ? "PENDING" : "FAILED",
      raw: r,
    };
  },
  async refund(reference, amount) {
    if (!KEY) return { ok: true, raw: { reference, amount, note: "dev" } };
    const r = await mp(`/refunds`, {
      method: "POST",
      body: JSON.stringify({
        session_id: reference,
        amount: amount ? amount / 100 : undefined,
      }),
    });
    return { ok: r.ok ?? r.status === "refunded", raw: r };
  },
};
