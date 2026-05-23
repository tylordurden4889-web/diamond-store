import { formatPrice } from "@/lib/utils";

const customers = [
  { name: "Sahan Perera", email: "sahan@example.com", orders: 5, spent: 1850000, joined: "Jan 2026" },
  { name: "Nethmi Rajapaksa", email: "nethmi@example.com", orders: 3, spent: 1250000, joined: "Feb 2026" },
  { name: "Damitha Liyanage", email: "damitha@example.com", orders: 8, spent: 2950000, joined: "Nov 2025" },
  { name: "Aisha Mohamed", email: "aisha@example.com", orders: 2, spent: 745000, joined: "Mar 2026" },
];

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">CRM</p>
        <h1 className="font-display text-4xl mt-1">Customers</h1>
      </div>

      <div className="bg-background border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr className="border-b">
              <th className="text-left py-3 px-4">Customer</th>
              <th className="text-left py-3 px-4">Joined</th>
              <th className="text-right py-3 px-4">Orders</th>
              <th className="text-right py-3 px-4">Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.email} className="border-b last:border-0 hover:bg-accent/30">
                <td className="py-3 px-4">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.email}</p>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{c.joined}</td>
                <td className="py-3 px-4 text-right">{c.orders}</td>
                <td className="py-3 px-4 text-right font-medium">{formatPrice(c.spent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
