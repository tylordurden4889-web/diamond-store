import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  const { orderNumber } = await params;
  const session = await auth();

  const order = await prisma.order
    .findUnique({
      where: { orderNumber },
      include: { items: true, events: { orderBy: { createdAt: "asc" } } },
    })
    .catch(() => null);

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Owner-only access (or admin)
  const userId = (session?.user as any)?.id;
  const role = (session?.user as any)?.role;
  if (order.userId && order.userId !== userId && role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(order);
}
