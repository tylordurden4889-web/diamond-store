import { NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendAbandonedCartEmail } from "@/lib/email";

const schema = z.object({
  email: z.string().email(),
  cart: z.any(),
});

/**
 * Captures an abandoned cart snapshot. A cron job (e.g. Vercel cron) should
 * call /api/cron/abandoned-cart to send recovery emails for carts older than
 * 1 hour and not yet recovered.
 */
export async function POST(req: Request) {
  try {
    const { email, cart } = schema.parse(await req.json());
    const recoverToken = crypto.randomBytes(24).toString("hex");
    await prisma.abandonedCart.create({
      data: { email, cartSnapshot: cart, recoverToken },
    });
    return NextResponse.json({ ok: true, recoverToken });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function GET() {
  // Send recovery emails for carts created 1+ hours ago, not yet emailed.
  const since = new Date(Date.now() - 1000 * 60 * 60);
  const carts = await prisma.abandonedCart
    .findMany({
      where: { emailedAt: null, recovered: false, createdAt: { lt: since } },
      take: 50,
    })
    .catch(() => []);

  for (const c of carts) {
    await sendAbandonedCartEmail(c.email, c.recoverToken).catch(() => null);
    await prisma.abandonedCart
      .update({ where: { id: c.id }, data: { emailedAt: new Date() } })
      .catch(() => null);
  }
  return NextResponse.json({ sent: carts.length });
}
