import Link from "next/link";
import { Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, formatDate } from "@/lib/utils";

// Mock data - in production fetch from /api/orders
const mockOrders = [
  {
    orderNumber: "MN-LX5JK-A1B2",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    status: "SHIPPED",
    total: 525000,
    items: 2,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80",
  },
  {
    orderNumber: "MN-LX23P-Q9R8",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
    status: "DELIVERED",
    total: 195000,
    items: 1,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80",
  },
];

export default function OrdersPage() {
  if (!mockOrders.length) {
    return (
      <div className="text-center py-20">
        <Package className="h-12 w-12 mx-auto opacity-30 mb-4" />
        <p className="font-display text-2xl mb-3">No orders yet</p>
        <p className="text-muted-foreground mb-6">When you place an order, it will appear here.</p>
        <Button asChild>
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display text-2xl mb-6">Orders</h2>
      <div className="space-y-4">
        {mockOrders.map((o) => (
          <Link
            key={o.orderNumber}
            href={`/order/${o.orderNumber}`}
            className="flex items-center gap-5 border p-4 md:p-5 hover:border-foreground transition-colors"
          >
            <div className="aspect-square w-16 md:w-20 bg-secondary overflow-hidden">
              <img src={o.image} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <p className="font-mono text-sm">{o.orderNumber}</p>
                <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 bg-secondary">
                  {o.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(o.createdAt)} · {o.items} item{o.items > 1 ? "s" : ""}
              </p>
              <p className="text-sm font-medium mt-1">{formatPrice(o.total)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
