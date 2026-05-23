import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { rateLimit, ipFromRequest } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(5),
});

export async function POST(req: Request) {
  const ip = ipFromRequest(req);
  const limit = rateLimit(`contact:${ip}`, { windowMs: 60_000, max: 5 });
  if (!limit.ok) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const data = schema.parse(await req.json());
    await prisma.contactMessage.create({ data });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }
}
