import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

const coupons = [
  { code: "WELCOME10", type: "PERCENT", value: 10, min: 0, used: 247, limit: null, active: true },
  { code: "SUMMER25", type: "PERCENT", value: 25, min: 1000000, used: 89, limit: 200, active: true },
  { code: "FREESHIP", type: "FREESHIP", value: 0, min: 0, used: 412, limit: null, active: true },
  { code: "FLAT5K", type: "FLAT", value: 500000, min: 2500000, used: 35, limit: 100, active: false },
];

export default function AdminCouponsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Marketing</p>
          <h1 className="font-display text-4xl mt-1">Coupons</h1>
        </div>
        <Button>
          <Plus className="h-3.5 w-3.5" />
          New Coupon
        </Button>
      </div>

      <div className="bg-background border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr className="border-b">
              <th className="text-left py-3 px-4">Code</th>
              <th className="text-left py-3 px-4">Type</th>
              <th className="text-left py-3 px-4">Value</th>
              <th className="text-left py-3 px-4">Min Subtotal</th>
              <th className="text-left py-3 px-4">Usage</th>
              <th className="text-left py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.code} className="border-b last:border-0 hover:bg-accent/30">
                <td className="py-3 px-4 font-mono">{c.code}</td>
                <td className="py-3 px-4 text-xs text-muted-foreground">{c.type}</td>
                <td className="py-3 px-4">
                  {c.type === "PERCENT" ? `${c.value}%` : c.type === "FLAT" ? formatPrice(c.value) : "Free Shipping"}
                </td>
                <td className="py-3 px-4 text-muted-foreground">{c.min ? formatPrice(c.min) : "—"}</td>
                <td className="py-3 px-4">
                  {c.used} {c.limit && `/ ${c.limit}`}
                </td>
                <td className="py-3 px-4">
                  <span className={`text-[10px] uppercase tracking-[0.2em] px-2 py-1 border ${c.active ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-secondary text-muted-foreground"}`}>
                    {c.active ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
