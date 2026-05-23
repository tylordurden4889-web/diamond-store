import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export default async function AccountPage() {
  const session = await auth();
  const user = session?.user as any;

  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-display text-2xl mb-6">Profile</h2>
        <div className="border p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Name" value={user?.name ?? "—"} />
          <Field label="Email" value={user?.email ?? "—"} />
          <Field label="Phone" value="—" />
          <Field label="Member since" value="2026" />
        </div>
        <Button variant="outline" className="mt-6">Edit Profile</Button>
      </section>

      <section>
        <h2 className="font-display text-2xl mb-6">Quick links</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { href: "/account/orders", label: "Track an order", desc: "View your latest orders" },
            { href: "/wishlist", label: "Your wishlist", desc: "Saved pieces for later" },
            { href: "/account/addresses", label: "Saved addresses", desc: "Faster checkout" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="border p-6 hover:border-foreground transition-colors"
            >
              <p className="font-medium">{l.label}</p>
              <p className="text-sm text-muted-foreground mt-1">{l.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-1">{label}</p>
      <p className="text-sm">{value}</p>
    </div>
  );
}
