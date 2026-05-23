import type { PaymentGateway } from "@/lib/payments";

/**
 * Cash on Delivery gateway.
 * Marks the order as PENDING payment until delivery, at which point the
 * delivery partner webhook (or admin) confirms PAID via /api/payments/cod/confirm.
 */
export const codGateway: PaymentGateway = {
  async init({ orderNumber }) {
    return {
      reference: `COD_${orderNumber}`,
      status: "PENDING",
    };
  },
  async verify(reference) {
    // In production, query your delivery partner / order system for this ref.
    return { status: "PENDING", raw: { reference } };
  },
  async refund(reference, amount) {
    // For COD, refunds are handled manually post-delivery. Return ok to record intent.
    return { ok: true, raw: { reference, amount, note: "manual COD refund" } };
  },
};
