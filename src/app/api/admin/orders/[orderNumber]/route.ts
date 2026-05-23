import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { sendShippingUpdateEmail } from "@/lib/email";

const schema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "PACKED",
    "SHIPPED",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
    "RETURNED",
    "REFUNDED",
  ]).optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED", "PARTIALLY_REFUNDED"]).optional(),
  trackingNumber: z.string().optional(),
  carrier: z.string().optional(),
  message: z.string().optional(),
});

export async function PATCH(req: Request, { params }: { params: Promise<{ orderNumber: string }> }) {
  const session = await auth();
  if ((session?.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { orderNumber } = await params;
  try {
    const body = schema.parse(await req.json());
    const order = await prisma.order.update({
      where: { orderNumber },
      data: {
        status: body.status,
        paymentStatus: body.paymentStatus,
        trackingNumber: body.trackingNumber,
        carrier: body.carrier,
        events: body.status
          ? { create: { status: body.status, message: body.message } }
          : undefined,
      },
    });
    if (body.status) {
      sendShippingUpdateEmail(order.email, orderNumber, body.status).catch(() => null);
    }
    return NextResponse.json(order);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
