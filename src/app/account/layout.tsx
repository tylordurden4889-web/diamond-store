import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { User, Package, MapPin, Heart, Eye, LogOut } from "lucide-react";

const links = [
  { href: "/account", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/recently-viewed", label: "Recently Viewed", icon: Eye },
];

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="container-tight py-12">
      <div className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-2">My Account</p>
        <h1 className="font-display text-4xl md:text-5xl">
          {user?.name ? `Hi, ${user.name.split(" ")[0]}.` : "My Account"}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12">
        <aside className="lg:sticky lg:top-24 self-start">
          <nav className="space-y-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-accent transition-colors"
              >
                <l.icon className="h-4 w-4 opacity-70" />
                {l.label}
              </Link>
            ))}
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button
                type="submit"
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-accent transition-colors text-muted-foreground"
              >
                <LogOut className="h-4 w-4 opacity-70" />
                Sign out
              </button>
            </form>
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
