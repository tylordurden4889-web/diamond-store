# MAISON — Premium Fashion E-Commerce Platform

A production-grade, full-stack fashion e-commerce platform built for the modern Sri Lankan luxury & streetwear market. Next.js 15 (App Router, RSC), TypeScript, Tailwind, Framer Motion, Prisma, NextAuth v5, and a multi-gateway payments layer (Stripe, Koko Pay, MintPay, Payzy, COD).

> **Status:** Functional foundation with luxury UI, complete checkout flow, admin dashboard, Sri Lanka delivery system, payments architecture, and SEO/analytics in place. Some integrations (Stripe webhooks, Koko/MintPay/Payzy) are wired with the right shape but require partner credentials and contract-level testing before going live.

---

## Tech Stack

| Layer            | Technology                                                                              |
| ---------------- | --------------------------------------------------------------------------------------- |
| **Framework**    | Next.js 15 (App Router, React 19, Server Components, Route Handlers)                    |
| **Language**     | TypeScript (strict)                                                                     |
| **UI**           | Tailwind CSS, ShadCN/Radix primitives, Framer Motion, Lucide icons, Recharts            |
| **Auth**         | NextAuth v5 (Auth.js) with Google OAuth + email/password (bcrypt 12), JWT sessions      |
| **Database**     | PostgreSQL via Prisma ORM                                                               |
| **Email**        | Resend (templates ready for SendGrid/SES drop-in)                                       |
| **Storage**      | Cloudinary (images & videos)                                                            |
| **Payments**     | Stripe + Koko Pay + MintPay + Payzy + Cash on Delivery (unified `PaymentGateway` API)   |
| **Analytics**    | GA4, Meta Pixel, TikTok Pixel (event-level: ViewItem, AddToCart, Checkout, Purchase)    |
| **Deployment**   | Vercel (frontend + API), Railway/Render/Neon for Postgres, Cloudinary for media         |

---

## Feature Map

### Customer-facing
- **Homepage:** Hero slider, trust strip, featured collections, trending, new arrivals, flash sale (live countdown), brand story, testimonials, Instagram gallery, recently viewed, newsletter
- **Shop:** `/shop` and `/shop/[category]` (mens, womens, streetwear, formal, casual, sportswear, shoes, bags, watches, accessories), filters (gender, size, color, max price), sort, pagination, mobile filter sheet
- **Product detail:** image gallery with thumbs + hover & modal zoom, size + color selection, qty selector, low-stock alerts, Add to Bag, Buy Now, Save, Share, **Order via WhatsApp**, related products, recently viewed, JSON-LD structured data
- **Cart:** persistent (zustand + localStorage), cart drawer + dedicated cart page, coupon codes (`WELCOME10`, `FREESHIP`)
- **Wishlist:** persisted, reactive
- **Checkout:** 3-section flow (contact, Sri Lanka shipping address, payment), province → district cascade, **dynamic shipping fee + COD eligibility per district**, all 5 payment methods, order summary with free-shipping threshold
- **Order tracking:** `/order/[orderNumber]` with status timeline (placed → packed → shipped → delivered)
- **Account:** profile, orders, addresses, wishlist, recently viewed, sign out
- **Auth:** email/password, Google OAuth, password reset via email (30-min token expiry)
- **Static pages:** about, contact (rate-limited form), FAQ, size guide, privacy / terms / returns / shipping policies, 404
- **WhatsApp floating button** (animated, pulse-effect)
- **Dark / light mode** (system-aware)

### Admin
- **Dashboard:** revenue chart (7d), orders chart, sales-by-category pie chart, KPI cards (revenue, orders, customers, conversion rate), low-stock alerts, recent orders table
- **Products:** searchable table with stock visibility, edit links
- **Orders:** full table with status badges, payment method, totals
- **Customers:** lifetime spend, orders count
- **Coupons:** percent / flat / free-ship types, usage tracking
- **Banners:** hero slide management
- **Reviews:** moderation queue (approve / reject)
- **Analytics:** standalone analytics page with charts and KPIs
- All admin routes are protected by `middleware.ts` requiring `role: "ADMIN"`

### Sri Lanka–specific
- Full **Province → District** dataset (all 9 provinces, 25 districts) in `src/lib/srilanka.ts`
- **Per-district shipping fees** (LKR 350 to LKR 750)
- **Per-district COD eligibility** (excludes Mullaitivu, Mannar, Kilinochchi for high-value COD)
- **Free shipping** over LKR 25,000 (configurable)
- **Estimated delivery** per district (1-7 business days)
- **WhatsApp order placement** from any product page (Daraz-style)
- **Koko Pay**, **MintPay**, **Payzy**, **COD** alongside cards
- Daraz-style COD logic: COD blocked above LKR 50,000 subtotal

### Marketing & Growth
- **Abandoned cart capture** (`/api/abandoned-cart`) — POST snapshot, GET cron sender (Vercel Cron / external scheduler)
- **Newsletter** (`/api/newsletter`) — Prisma `NewsletterSubscriber` model, rate-limited
- **Low-stock alerts** email template (admin notifications)
- **GA4 + Meta Pixel + TikTok Pixel** (env-gated, `track.*` helpers in `src/components/shared/analytics.tsx`)
- **Sitemap** (`/sitemap.xml`) — auto-includes all categories and products
- **Robots** (`/robots.txt`) — admin/account/checkout/api blocked from crawlers
- **JSON-LD structured data** on product pages (Schema.org Product + AggregateRating)
- **OpenGraph + Twitter** metadata via Next metadata API

---

## Folder Structure

```
src/
├── app/
│   ├── (auth)/                  # Auth pages: sign-in, sign-up, forgot-password, reset-password
│   ├── account/                 # User dashboard (protected)
│   ├── admin/                   # Admin console (role: ADMIN)
│   ├── api/                     # Route handlers (auth, products, checkout, orders, webhooks, ...)
│   ├── shop/                    # /shop and /shop/[category]
│   ├── product/[slug]/
│   ├── order/[orderNumber]/
│   ├── cart/, checkout/, wishlist/
│   ├── about/, contact/, faq/, size-guide/, policies/[slug]/
│   ├── layout.tsx, page.tsx, sitemap.ts, robots.ts, not-found.tsx
│   └── globals.css
├── components/
│   ├── layout/                  # Navbar, Footer, MobileNav, AnnouncementBar
│   ├── home/                    # Hero, ProductRail, FlashSale, BrandStory, Testimonials, ...
│   ├── product/                 # ProductCard, ProductGrid, ProductGallery, ProductDetail
│   ├── shop/, cart/, checkout/, admin/
│   ├── shared/                  # Analytics, WhatsAppFloat, AbandonedCartTracker
│   ├── providers/               # ThemeProvider, SessionProvider
│   └── ui/                      # ShadCN primitives (button, input, sheet, select, ...)
├── data/                        # mock products, categories, testimonials (replace with Prisma in prod)
├── lib/
│   ├── auth.ts                  # NextAuth config
│   ├── prisma.ts
│   ├── email.ts                 # Resend templates
│   ├── srilanka.ts              # Provinces, districts, fees, COD logic
│   ├── payments/                # stripe, koko, mintpay, payzy, cod, index (gateway registry)
│   ├── rate-limit.ts
│   ├── site.ts                  # Brand config
│   └── utils.ts                 # cn(), formatPrice(), discountPercent(), generateOrderNumber()
├── store/                       # zustand: cart, wishlist, recently-viewed (persisted)
├── types/
└── middleware.ts                # /admin and /account protection
prisma/
├── schema.prisma                # User, Account, Session, Product, Variant, Cart, Order, ...
└── seed.ts                      # Categories + Products + Admin user + Coupons
```

---

## Local Setup

### Prerequisites
- Node.js 22+
- pnpm (or npm / yarn / bun)
- PostgreSQL 14+ (locally, Docker, Neon, Supabase, or Railway)

### Install & run

```bash
# 1. Install
pnpm install

# 2. Configure environment
cp .env.example .env
# Fill in DATABASE_URL, AUTH_SECRET (openssl rand -base64 32), and any provider keys.

# 3. Database
pnpm db:push          # apply schema
pnpm db:seed          # populate categories, products, admin user

# 4. Run
pnpm dev              # http://localhost:3000
```

**Default admin credentials** (after seed): `admin@maison.lk` / `admin1234` — **change this immediately** in production.

### Useful scripts
| Command           | What it does                                                  |
| ----------------- | ------------------------------------------------------------- |
| `pnpm dev`        | Start Next.js dev server                                      |
| `pnpm build`      | Production build (runs `prisma generate` first)               |
| `pnpm start`      | Run production server                                         |
| `pnpm lint`       | ESLint                                                        |
| `pnpm typecheck`  | TypeScript type-check (no emit)                               |
| `pnpm db:push`    | Sync Prisma schema to database (no migration history)         |
| `pnpm db:migrate` | Generate + apply migrations                                   |
| `pnpm db:studio`  | Open Prisma Studio                                            |
| `pnpm db:seed`    | Run `prisma/seed.ts`                                          |

---

## Environment Variables

See [`.env.example`](./.env.example) for the full list. Highlights:

| Variable                    | Required | Notes                                                              |
| --------------------------- | -------- | ------------------------------------------------------------------ |
| `DATABASE_URL`              | yes      | Postgres connection string                                         |
| `AUTH_SECRET`               | yes      | `openssl rand -base64 32`                                          |
| `AUTH_URL`                  | yes      | Public URL of the deployed site                                    |
| `GOOGLE_CLIENT_ID/SECRET`   | optional | Required for Google OAuth                                          |
| `RESEND_API_KEY`            | optional | Without it, emails log to console                                  |
| `STRIPE_SECRET_KEY`         | optional | Without it, checkout falls back to a dev redirect                  |
| `KOKO_API_KEY`              | optional | Sri Lanka BNPL                                                     |
| `MINTPAY_API_KEY`           | optional | Sri Lanka BNPL                                                     |
| `PAYZY_API_KEY`             | optional | Sri Lanka wallet                                                   |
| `CLOUDINARY_*`              | optional | Image hosting                                                      |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | optional | Google Analytics 4                                              |
| `NEXT_PUBLIC_FB_PIXEL_ID`   | optional | Meta / Facebook Pixel                                              |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | optional | TikTok Pixel                                                     |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | yes    | E.164 without `+` (e.g. `94771234567`)                             |

---

## Deployment

### Frontend → Vercel

1. Push the repo to GitHub.
2. Import into [Vercel](https://vercel.com/new) — framework auto-detected as Next.js.
3. Add environment variables (copy from your `.env`).
4. Deploy. Subsequent pushes to `main` deploy automatically.

### Database → Neon / Railway / Supabase

1. Create a Postgres database. Copy the connection string into `DATABASE_URL`.
2. From your local machine: `pnpm db:push && pnpm db:seed`.

### Webhooks

- **Stripe:** add `https://your-domain.com/api/webhooks/stripe` to your Stripe dashboard. Listen to `checkout.session.completed`, `checkout.session.async_payment_failed`, `checkout.session.expired`. Set `STRIPE_WEBHOOK_SECRET`.
- **Koko / MintPay / Payzy:** point their IPN/callback URLs to `/api/webhooks/koko`, `/api/webhooks/mintpay`, `/api/webhooks/payzy` (add these endpoints when you have provider docs).

### Cron jobs (Vercel Cron)

Create `vercel.json` and add:

```json
{
  "crons": [{ "path": "/api/abandoned-cart", "schedule": "0 */1 * * *" }]
}
```

This sends abandoned-cart recovery emails every hour for carts older than 60 minutes.

### Image hosting

The app accepts external images by default (Unsplash for the seed). Replace with Cloudinary for production. Add Cloudinary upload preset and use `next/image` with the `cloudinary` loader.

---

## Architecture & Design Decisions

- **Server Components by default.** Only interactive widgets are `"use client"` — preserves bundle size and SSR-first SEO.
- **Money in minor units (cents).** All prices stored as integers (`8500` LKR = `850000`). `formatPrice()` handles display.
- **Server-side total recompute** in `/api/checkout` prevents price tampering — shipping, discount, total are all re-derived from authoritative data.
- **Payment gateway abstraction** — every provider implements `init / verify / refund`. Adding a new provider is a single file.
- **Persistent cart in localStorage** (zustand persist middleware) — no backend round-trip on every cart action.
- **Edge-friendly middleware** — `middleware.ts` runs at the edge for `/admin` and `/account` route protection.
- **Rate limiting** — in-memory limiter on `/api/checkout`, `/api/newsletter`, `/api/contact`, `/api/auth/*`. Swap for Upstash Redis for multi-instance deployments.
- **SEO & a11y:** semantic HTML, `aria-label`s on interactive elements, JSON-LD on PDP, sitemap, robots, OG/Twitter cards, `metadata.title.template`, hover-state-aware focus rings, dark-mode contrast.

---

## What's Stubbed vs Production-ready

| Area                      | Production-ready                                | Needs partner work                                  |
| ------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| Schema, types, validation | ✓ Zod everywhere, Prisma migrations             |                                                     |
| Auth                      | ✓ Credentials + Google + reset                  | Add 2FA / OTP if required (Dialog/Airtel SMS gateway) |
| Stripe                    | ✓ Checkout + webhook signature                  | Replace test keys                                   |
| Koko / MintPay / Payzy    | ✓ Interface + dev fallback                      | Replace mock fetch with each provider's signed SDK  |
| Email                     | ✓ Templates + Resend integration                | Configure DNS / domain / sender authentication      |
| Cloudinary                | ✓ Config in place                               | Replace mock URLs in `src/data/products.ts`         |
| Admin product CRUD        | ✓ Read views + API stub                         | Wire create/edit forms to `/api/admin/products`     |
| Reviews submission        | ✓ Schema + moderation UI                        | Build customer-facing review form                   |
| Order returns flow        | ✓ Schema fields                                 | Build customer return wizard                        |
| 2FA / Dialog OTP          | Architecture compatible (NextAuth)              | Plug an OTP provider                                |
| Live search ranking       | ✓ Substring + tag match                         | Plug Algolia / Meilisearch / Postgres trigram       |

---

## Brand Customisation

- **Brand name:** edit `siteConfig.name` in `src/lib/site.ts`
- **Logo:** swap text in `src/components/layout/navbar.tsx` and `footer.tsx` for an SVG / image
- **Color palette:** edit CSS variables in `src/app/globals.css` (root + `.dark`)
- **Typography:** swap `Inter` and `Playfair_Display` in `src/app/layout.tsx` for any Google Font

---

## Roadmap (post-launch)

- Customer review submission UI
- Multi-currency support (USD/EUR for international shipping launch)
- Algolia or Meilisearch integration for AI-style search ranking
- Admin product create/edit forms
- Loyalty program (tiered rewards)
- Live inventory sync with offline POS
- AI fit recommendations using user purchase history
- Headless mobile app (React Native — schema is already API-first)

---

## License

Proprietary. All rights reserved.

— Built with care for the next generation of Sri Lankan fashion brands.
