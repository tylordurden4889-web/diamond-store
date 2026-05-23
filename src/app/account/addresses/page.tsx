import { Button } from "@/components/ui/button";
import { MapPin, Plus } from "lucide-react";

// Mock - in production fetch from API
const addresses = [
  {
    id: "a1",
    label: "Home",
    fullName: "Sahan Perera",
    line1: "No. 24, Galle Road",
    line2: "Apt 3B",
    city: "Colombo 03",
    district: "Colombo",
    province: "Western",
    postalCode: "00300",
    phone: "+94 77 123 4567",
    isDefault: true,
  },
];

export default function AddressesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl">Addresses</h2>
        <Button variant="outline" size="sm">
          <Plus className="h-3.5 w-3.5" />
          Add new
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((a) => (
          <div key={a.id} className="border p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <p className="text-sm font-medium">{a.label}</p>
                {a.isDefault && (
                  <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 bg-foreground text-background">
                    Default
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm">{a.fullName}</p>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              {a.line1}
              {a.line2 && <>, {a.line2}</>}
              <br />
              {a.city}, {a.district} {a.postalCode}
              <br />
              {a.province} Province · Sri Lanka
              <br />
              {a.phone}
            </p>
            <div className="mt-4 flex gap-3 text-xs">
              <button className="underline underline-offset-4">Edit</button>
              <button className="underline underline-offset-4 text-muted-foreground">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
