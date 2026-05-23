"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const revenueData = [
  { d: "Mon", v: 285_000 },
  { d: "Tue", v: 412_000 },
  { d: "Wed", v: 380_000 },
  { d: "Thu", v: 524_000 },
  { d: "Fri", v: 612_000 },
  { d: "Sat", v: 845_000 },
  { d: "Sun", v: 720_000 },
];

const categoryData = [
  { name: "Men", value: 35 },
  { name: "Women", value: 28 },
  { name: "Streetwear", value: 18 },
  { name: "Shoes", value: 12 },
  { name: "Accessories", value: 7 },
];

const COLORS = ["#0a0a0a", "#404040", "#737373", "#a3a3a3", "#d4d4d4"];

export function RevenueChart() {
  return (
    <div className="h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--foreground))" stopOpacity={0.25} />
              <stop offset="100%" stopColor="hsl(var(--foreground))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={11} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              fontSize: 12,
            }}
            formatter={(v: number) => [`LKR ${v.toLocaleString()}`, "Revenue"]}
          />
          <Area type="monotone" dataKey="v" stroke="hsl(var(--foreground))" fill="url(#rev)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const ordersData = [
  { d: "Mon", orders: 12 },
  { d: "Tue", orders: 18 },
  { d: "Wed", orders: 15 },
  { d: "Thu", orders: 22 },
  { d: "Fri", orders: 28 },
  { d: "Sat", orders: 35 },
  { d: "Sun", orders: 31 },
];

export function OrdersChart() {
  return (
    <div className="h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ordersData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="d" stroke="hsl(var(--muted-foreground))" fontSize={11} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              fontSize: 12,
            }}
          />
          <Bar dataKey="orders" fill="hsl(var(--foreground))" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryPieChart() {
  return (
    <div className="h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={categoryData} dataKey="value" innerRadius={50} outerRadius={90} paddingAngle={2}>
            {categoryData.map((_, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              fontSize: 12,
            }}
            formatter={(v: number) => [`${v}%`, "Share"]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        {categoryData.map((c, i) => (
          <div key={c.name} className="flex items-center gap-1.5 text-xs">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
            {c.name} <span className="text-muted-foreground">{c.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
