import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  code: z.string().min(1),
  subtotal: z.number().int().nonnegative(),
});

export async function POST(req: Request) {
  try {
    const { code, subtotal } = schema.parse(await req.json());
    const c = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });
    if (!c || !c.active) return NextResponse.json({ error: "Invalid coupon" }, { status: 400 });
    if (c.expiresAt && c.expiresAt < new Date())
      return NextResponse.json({ error: "Coupon expired" }, { status: 400 });
    if (c.usageLimit && c.usageCount >= c.usageLimit)
      return NextResponse.json({ error: "Coupon limit reached" }, { status: 400 });
    if (subtotal < c.minSubtotal)
      return NextResponse.json({ error: `Minimum subtotal not met` }, { status: 400 });

    let discount = 0;
    let freeShipping = false;
    if (c.type === "PERCENT") {
      discount = Math.floor((subtotal * c.value) / 100);
      if (c.maxDiscount) discount = Math.min(discount, c.maxDiscount);
    } else if (c.type === "FLAT") {
      discount = Math.min(c.value, subtotal);
    } else if (c.type === "FREESHIP") {
      freeShipping = true;
    }

    return NextResponse.json({ ok: true, code: c.code, type: c.type, discount, freeShipping });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
