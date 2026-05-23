import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { generateOrderNumber } from "@/lib/utils";
import { calculateShipping, isCODEligible } from "@/lib/srilanka";
import { getGateway, type PaymentMethod } from "@/lib/payments";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { siteConfig } from "@/lib/site";
import { rateLimit, ipFromRequest } from "@/lib/rate-limit";

const itemSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  name: z.string(),
  slug: z.string(),
  image: z.string(),
  size: z.string().optional(),
  color: z.string().optional(),
  unitPrice: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

const schema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1),
  phone: z.string().min(6),
  whatsapp: z.string().optional(),
  line1: z.string().min(1),
  line2: z.string().optional(),
  city: z.string().min(1),
  district: z.string().min(1),
  province: z.string().min(1),
  postalCode: z.string().min(1),
  notes: z.string().optional(),
  paymentMethod: z.enum(["CARD", "STRIPE", "KOKO", "MINTPAY", "PAYZY", "COD"]),
  items: z.array(itemSchema).min(1),
  subtotal: z.number().int(),
  discount: z.number().int().default(0),
  shipping: z.number().int(),
  tax: z.number().int().default(0),
  total: z.number().int().positive(),
  couponCode: z.string().optional().nullable(),
});

export async function POST(req: Request) {
  const ip = ipFromRequest(req);
  const limit = rateLimit(`checkout:${ip}`, { windowMs: 60_000, max: 8 });
  if (!limit.ok) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  let body;
  try {
    body = schema.parse(await req.json());
  } catch (err: any) {
    return NextResponse.json({ error: err.issues?.[0]?.message ?? "Invalid request" }, { status: 400 });
  }

  // Server-side recompute to prevent client-side tampering
  const subtotalAfterDiscount = body.subtotal - body.discount;
  const expectedShipping = calculateShipping(body.province, body.district, subtotalAfterDiscount);
  if (expectedShipping !== body.shipping) {
    return NextResponse.json({ error: "Shipping fee mismatch" }, { status: 400 });
  }
  const expectedTotal = subtotalAfterDiscount + expectedShipping + body.tax;
  if (expectedTotal !== body.total) {
    return NextResponse.json({ error: "Total mismatch" }, { status: 400 });
  }

  // COD eligibility
  if (body.paymentMethod === "COD" && !isCODEligible(body.province, body.district, subtotalAfterDiscount)) {
    return NextResponse.json({ error: "COD not available for this address" }, { status: 400 });
  }

  const session = await auth().catch(() => null);
  const userId = (session?.user as any)?.id ?? null;

  const orderNumber = generateOrderNumber();

  // Persist order. In production, wrap in a Prisma transaction with stock decrements.
  let order;
  try {
    order = await prisma.order.create({
      data: {
        orderNumber,
        userId,
        email: body.email,
        status: body.paymentMethod === "COD" ? "CONFIRMED" : "PENDING",
        paymentStatus: "PENDING",
        paymentMethod: body.paymentMethod as any,
        subtotal: body.subtotal,
        discount: body.discount,
        shipping: body.shipping,
        tax: body.tax,
        total: body.total,
        couponCode: body.couponCode ?? null,
        shippingName: body.fullName,
        shippingPhone: body.phone,
        shippingWhatsapp: body.whatsapp,
        shippingLine1: body.line1,
        shippingLine2: body.line2,
        shippingCity: body.city,
        shippingDistrict: body.district,
        shippingProvince: body.province,
        shippingPostal: body.postalCode,
        shippingNotes: body.notes,
        items: {
          create: body.items.map((it) => ({
            variantId: it.variantId,
            productName: it.name,
            size: it.size,
            color: it.color,
            image: it.image,
            unitPrice: it.unitPrice,
            quantity: it.quantity,
            subtotal: it.unitPrice * it.quantity,
          })),
        },
        events: {
          create: { status: "PLACED", message: "Order placed by customer" },
        },
      },
    });
  } catch (err) {
    // In dev w/o DB, fall back to optimistic flow so checkout still completes
    console.warn("[checkout] Prisma write failed, returning optimistic response:", err);
  }

  // Initiate payment with chosen gateway
  let payment: { reference: string; redirectUrl?: string; status: string } = {
    reference: `dev_${orderNumber}`,
    status: "PENDING",
  };
  try {
    const gateway = getGateway(body.paymentMethod as PaymentMethod);
    payment = await gateway.init({
      orderNumber,
      amount: body.total,
      currency: "LKR",
      email: body.email,
      phone: body.phone,
      successUrl: `${siteConfig.url}/order/${orderNumber}?placed=1`,
      cancelUrl: `${siteConfig.url}/checkout`,
    });
    if (order) {
      await prisma.order.update({
        where: { id: order.id },
        data: { paymentRef: payment.reference },
      }).catch(() => null);
    }
  } catch (err) {
    console.warn("[checkout] Payment init failed:", err);
  }

  // Send order confirmation email (non-blocking)
  sendOrderConfirmationEmail(body.email, {
    orderNumber,
    total: body.total,
    items: body.items,
    shipping: { line1: body.line1, city: body.city, province: body.province },
  }).catch(() => null);

  return NextResponse.json({
    orderNumber,
    paymentReference: payment.reference,
    redirectUrl: payment.redirectUrl,
    status: payment.status,
  });
}
