import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { slugify } from "@/lib/utils";

async function requireAdmin() {
  const session = await auth();
  if ((session?.user as any)?.role !== "ADMIN") return null;
  return session;
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const data = await prisma.product
    .findMany({ include: { variants: true, category: true }, orderBy: { createdAt: "desc" } })
    .catch(() => []);
  return NextResponse.json({ data });
}

const schema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().int().positive(),
  compareAt: z.number().int().positive().optional(),
  categoryId: z.string(),
  images: z.array(z.string()).min(1),
  sku: z.string().min(1),
  material: z.string().optional(),
  careInfo: z.string().optional(),
  tags: z.array(z.string()).default([]),
  gender: z.enum(["MEN", "WOMEN", "UNISEX", "KIDS"]).default("UNISEX"),
});

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try {
    const body = schema.parse(await req.json());
    const product = await prisma.product.create({
      data: { ...body, slug: slugify(body.name) },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? "Invalid request" }, { status: 400 });
  }
}
