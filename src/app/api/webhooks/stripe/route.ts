import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { sendShippingUpdateEmail } from "@/lib/email";

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-10-28.acacia" as any })
  : null;

export async function POST(req: Request) {
  if (!stripe) return NextResponse.json({ ok: true, dev: true });

  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook signature failed: ${err.message}` }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderNumber = session.metadata?.orderNumber;
      if (orderNumber) {
        await prisma.order
          .update({
            where: { orderNumber },
            data: {
              paymentStatus: "PAID",
              status: "CONFIRMED",
              events: { create: { status: "PAID", message: "Payment confirmed via Stripe" } },
            },
          })
          .catch(() => null);
        if (session.customer_email) {
          sendShippingUpdateEmail(session.customer_email, orderNumber, "CONFIRMED").catch(() => null);
        }
      }
      break;
    }
    case "checkout.session.async_payment_failed":
    case "checkout.session.expired": {
      const s = event.data.object as Stripe.Checkout.Session;
      if (s.metadata?.orderNumber) {
        await prisma.order
          .update({
            where: { orderNumber: s.metadata.orderNumber },
            data: { paymentStatus: "FAILED", events: { create: { status: "FAILED", message: "Payment failed" } } },
          })
          .catch(() => null);
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
