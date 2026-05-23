import { TrendingUp, Package, DollarSign, Users, AlertTriangle } from "lucide-react";
import { CategoryPieChart, OrdersChart, RevenueChart } from "@/components/admin/charts";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Admin · Dashboard" };

export default function AdminDashboard() {
  const lowStock = products.filter((p) => p.variants.some((v) => v.stock <= 3)).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Overview
        </p>
        <h1 className="font-display text-4xl mt-1">Dashboard</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={DollarSign} label="Revenue (7d)" value="LKR 3.78M" change="+12.4%" trend="up" />
        <KpiCard icon={Package} label="Orders (7d)" value="161" change="+8.1%" trend="up" />
        <KpiCard icon={Users} label="New customers" value="42" change="+5.2%" trend="up" />
        <KpiCard icon={TrendingUp} label="Conv. rate" value="3.2%" change="+0.4%" trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-background border p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Revenue</p>
              <h3 className="font-display text-2xl mt-0.5">Last 7 days</h3>
            </div>
          </div>
          <RevenueChart />
        </div>
        <div className="bg-background border p-6">
          <div className="mb-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">By Category</p>
            <h3 className="font-display text-2xl mt-0.5">Sales mix</h3>
          </div>
          <CategoryPieChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-background border p-6">
          <div className="mb-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Orders</p>
            <h3 className="font-display text-2xl mt-0.5">Daily volume</h3>
          </div>
          <OrdersChart />
        </div>

        <div className="bg-background border p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <h3 className="font-display text-xl">Low stock alerts</h3>
          </div>
          <ul className="space-y-3">
            {lowStock.map((p) => {
              const min = Math.min(...p.variants.map((v) => v.stock));
              return (
                <li key={p.id} className="flex gap-3 items-center pb-3 border-b last:border-0">
                  <div className="aspect-square w-10 bg-secondary overflow-hidden">
                    <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{formatPrice(p.price)}</p>
                  </div>
                  <span className="text-xs text-amber-600 font-medium">{min} left</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="bg-background border p-6">
        <h3 className="font-display text-xl mb-4">Recent orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <tr className="border-b">
                <th className="text-left py-3 px-2">Order</th>
                <th className="text-left py-3 px-2">Customer</th>
                <th className="text-left py-3 px-2">Status</th>
                <th className="text-left py-3 px-2">Payment</th>
                <th className="text-right py-3 px-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "MN-LX5JK-A1B2", c: "Sahan Perera", s: "SHIPPED", p: "COD", t: 525000 },
                { id: "MN-LX5J3-C9D4", c: "Nethmi Rajapaksa", s: "PROCESSING", p: "Card", t: 385000 },
                { id: "MN-LX5IZ-X7Y2", c: "Damitha Liyanage", s: "DELIVERED", p: "Koko Pay", t: 215000 },
                { id: "MN-LX5IM-P3Q1", c: "Aisha Mohamed", s: "PACKED", p: "MintPay", t: 645000 },
              ].map((r) => (
                <tr key={r.id} className="border-b last:border-0 hover:bg-accent/30">
                  <td className="py-3 px-2 font-mono text-xs">{r.id}</td>
                  <td className="py-3 px-2">{r.c}</td>
                  <td className="py-3 px-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 bg-secondary">
                      {r.s}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-muted-foreground">{r.p}</td>
                  <td className="py-3 px-2 text-right font-medium">{formatPrice(r.t)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  change,
  trend,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}) {
  return (
    <div className="bg-background border p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
          <p className="font-display text-2xl mt-2">{value}</p>
        </div>
        <Icon className="h-4 w-4 opacity-50" />
      </div>
      <p className={`mt-3 text-xs ${trend === "up" ? "text-emerald-700" : "text-red-600"}`}>
        {change} vs last week
      </p>
    </div>
  );
}
