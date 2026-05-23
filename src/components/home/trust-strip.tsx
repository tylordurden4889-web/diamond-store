import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";

export function TrustStrip() {
  const items = [
    { icon: Truck, title: "Free Islandwide Shipping", sub: "Over LKR 25,000" },
    { icon: ShieldCheck, title: "Secure Checkout", sub: "256-bit SSL encrypted" },
    { icon: RotateCcw, title: "14-Day Returns", sub: "No questions asked" },
    { icon: Headphones, title: "WhatsApp Support", sub: "8am - 10pm daily" },
  ];
  return (
    <section className="border-y bg-background">
      <div className="container-tight grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3 px-4 md:px-6 py-6 first:pl-0 last:pr-0">
            <Icon className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-xs md:text-sm font-medium leading-tight">{title}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
