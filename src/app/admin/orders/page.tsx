import { formatPrice, formatDate } from "@/lib/utils";

const orders = [
  { id: "MN-LX5JK-A1B2", customer: "Sahan Perera", email: "sahan@example.com", date: new Date(), status: "SHIPPED", payment: "COD", total: 525000, items: 2 },
  { id: "MN-LX5J3-C9D4", customer: "Nethmi Rajapaksa", email: "nethmi@example.com", date: new Date(Date.now() - 86400_000), status: "PROCESSING", payment: "Card", total: 385000, items: 1 },
  { id: "MN-LX5IZ-X7Y2", customer: "Damitha Liyanage", email: "damitha@example.com", date: new Date(Date.now() - 86400_000 * 2), status: "DELIVERED", payment: "Koko Pay", total: 215000, items: 1 },
  { id: "MN-LX5IM-P3Q1", customer: "Aisha Mohamed", email: "aisha@example.com", date: new Date(Date.now() - 86400_000 * 3), status: "PACKED", payment: "MintPay", total: 645000, items: 3 },
  { id: "MN-LX5HN-K2L8", customer: "Ravindu Silva", email: "ravindu@example.com", date: new Date(Date.now() - 86400_000 * 5), status: "PENDING", payment: "Payzy", total: 145000, items: 1 },
];

const STATUS_COLOR: Record<string, string> = {
  PENDING: "bg-yellow-50 text-yellow-700 border-yellow-200",
  PROCESSING: "bg-blue-50 text-blue-700 border-blue-200",
  PACKED: "bg-purple-50 text-purple-700 border-purple-200",
  SHIPPED: "bg-indigo-50 text-indigo-700 border-indigo-200",
  DELIVERED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  CANCELLED: "bg-red-50 text-red-700 border-red-200",
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Operations</p>
        <h1 className="font-display text-4xl mt-1">Orders</h1>
      </div>

      <div className="bg-background border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr className="border-b">
              <th className="text-left py-3 px-4">Order</th>
              <th className="text-left py-3 px-4">Customer</th>
              <th className="text-left py-3 px-4">Date</th>
              <th className="text-left py-3 px-4">Items</th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Payment</th>
              <th className="text-right py-3 px-4">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b last:border-0 hover:bg-accent/30">
                <td className="py-3 px-4 font-mono text-xs">{o.id}</td>
                <td className="py-3 px-4">
                  <p className="font-medium">{o.customer}</p>
                  <p className="text-xs text-muted-foreground">{o.email}</p>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{formatDate(o.date)}</td>
                <td className="py-3 px-4">{o.items}</td>
                <td className="py-3 px-4">
                  <span className={`text-[10px] uppercase tracking-[0.2em] px-2 py-1 border ${STATUS_COLOR[o.status]}`}>
                    {o.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{o.payment}</td>
                <td className="py-3 px-4 text-right font-medium">{formatPrice(o.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
