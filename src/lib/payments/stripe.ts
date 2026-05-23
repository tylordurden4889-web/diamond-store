import Stripe from "stripe";
import type { PaymentGateway } from "@/lib/payments";

const stripeClient = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-10-28.acacia" as any })
  : null;

export const stripe: PaymentGateway = {
  async init(input) {
    if (!stripeClient) {
      // dev fallback - simulate redirect
      return {
        reference: `stripe_dev_${input.orderNumber}`,
        redirectUrl: input.successUrl,
        status: "REQUIRES_REDIRECT",
      };
    }

    const session = await stripeClient.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: input.currency.toLowerCase(),
            product_data: { name: `MAISON Order ${input.orderNumber}` },
            unit_amount: input.amount,
          },
          quantity: 1,
        },
      ],
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      customer_email: input.email,
      metadata: { orderNumber: input.orderNumber, ...(input.metadata || {}) },
    });

    return {
      reference: session.id,
      redirectUrl: session.url ?? input.successUrl,
      status: "REQUIRES_REDIRECT",
    };
  },

  async verify(reference) {
    if (!stripeClient) return { status: "PAID", raw: { reference, note: "dev" } };
    const session = await stripeClient.checkout.sessions.retrieve(reference);
    return {
      status:
        session.payment_status === "paid"
          ? "PAID"
          : session.payment_status === "unpaid"
            ? "PENDING"
            : "FAILED",
      raw: session,
    };
  },

  async refund(reference, amount) {
    if (!stripeClient) return { ok: true, raw: { reference, amount, note: "dev" } };
    const session = await stripeClient.checkout.sessions.retrieve(reference);
    const piId = typeof session.payment_intent === "string" ? session.payment_intent : null;
    if (!piId) return { ok: false };
    const refund = await stripeClient.refunds.create({
      payment_intent: piId,
      amount: amount,
    });
    return { ok: refund.status === "succeeded", raw: refund };
  },
};
