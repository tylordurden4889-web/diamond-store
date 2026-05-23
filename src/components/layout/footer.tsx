import Link from "next/link";
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { NewsletterForm } from "@/components/home/newsletter";

const sections = [
  {
    title: "Shop",
    links: [
      { label: "Men", href: "/shop/mens" },
      { label: "Women", href: "/shop/womens" },
      { label: "Streetwear", href: "/shop/streetwear" },
      { label: "Shoes", href: "/shop/shoes" },
      { label: "Bags", href: "/shop/bags" },
      { label: "Watches", href: "/shop/watches" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Sale", href: "/shop?sale=true" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Shipping", href: "/policies/shipping" },
      { label: "Returns", href: "/policies/returns" },
      { label: "Order Tracking", href: "/account/orders" },
      { label: "Size Guide", href: "/size-guide" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms of Service", href: "/policies/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container-tight py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="font-display text-3xl lg:text-4xl tracking-[-0.01em] mb-4 text-balance">
              Stay in the loop.
            </h3>
            <p className="text-sm text-background/70 mb-8 max-w-md">
              Subscribe for exclusive drops, members-only previews, and 10% off your first order.
            </p>
            <NewsletterForm />
            <div className="mt-12 space-y-2 text-sm text-background/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 opacity-60" /> {siteConfig.address}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 opacity-60" /> {siteConfig.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 opacity-60" /> {siteConfig.email}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h4 className="text-[11px] uppercase tracking-[0.25em] font-medium mb-5">
                  {s.title}
                </h4>
                <ul className="space-y-3">
                  {s.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-background/70 hover:text-background transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col-reverse md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl tracking-[0.3em]">MAISON</span>
            <span className="text-xs text-background/50">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/70 hover:text-background text-xs uppercase tracking-wider"
              aria-label="TikTok"
            >
              TikTok
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-background/50">
          <span>Visa</span>
          <span>·</span>
          <span>Mastercard</span>
          <span>·</span>
          <span>Amex</span>
          <span>·</span>
          <span>Koko Pay</span>
          <span>·</span>
          <span>MintPay</span>
          <span>·</span>
          <span>Payzy</span>
          <span>·</span>
          <span>Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
