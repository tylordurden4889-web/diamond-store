import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, Users, Tag, ImageIcon, MessageSquare, BarChart3 } from "lucide-react";
import { signOut } from "@/lib/auth";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/coupons", label: "Coupons", icon: Tag },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="grid lg:grid-cols-[260px_1fr] min-h-screen">
        <aside className="hidden lg:flex flex-col bg-foreground text-background sticky top-0 h-screen overflow-y-auto">
          <div className="p-6 border-b border-background/10">
            <Link href="/" className="font-display text-xl tracking-[0.3em]">MAISON</Link>
            <p className="text-[10px] uppercase tracking-[0.25em] mt-1 opacity-60">Admin Console</p>
          </div>
          <nav className="flex-1 p-3 space-y-0.5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-background/10 transition-colors"
              >
                <l.icon className="h-4 w-4 opacity-70" />
                {l.label}
              </Link>
            ))}
          </nav>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
            className="p-3 border-t border-background/10"
          >
            <button
              type="submit"
              className="w-full text-left px-3 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-background/10"
            >
              Sign out
            </button>
          </form>
        </aside>

        <main className="overflow-x-auto">
          <header className="lg:hidden bg-foreground text-background px-5 h-14 flex items-center sticky top-0 z-10">
            <Link href="/" className="font-display text-lg tracking-[0.3em]">MAISON Admin</Link>
          </header>
          <div className="p-6 lg:p-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
