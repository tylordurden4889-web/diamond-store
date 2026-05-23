import { CategoryPieChart, OrdersChart, RevenueChart } from "@/components/admin/charts";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Insights</p>
        <h1 className="font-display text-4xl mt-1">Analytics</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-background border p-6">
          <h3 className="font-display text-2xl mb-4">Revenue trend</h3>
          <RevenueChart />
        </div>
        <div className="bg-background border p-6">
          <h3 className="font-display text-2xl mb-4">Order volume</h3>
          <OrdersChart />
        </div>
        <div className="bg-background border p-6 lg:col-span-2">
          <h3 className="font-display text-2xl mb-4">Sales by category</h3>
          <CategoryPieChart />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: "Avg. order value", v: "LKR 23,450" },
          { l: "Cart abandonment", v: "62%" },
          { l: "Repeat customer rate", v: "31%" },
          { l: "Returns rate", v: "4.2%" },
        ].map((s) => (
          <div key={s.l} className="bg-background border p-5">
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{s.l}</p>
            <p className="font-display text-2xl mt-2">{s.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
