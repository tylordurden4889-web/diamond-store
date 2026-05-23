import { notFound } from "next/navigation";

const policies: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information we collect",
        body: "We collect information you provide directly (account details, shipping addresses, order history), automatically through cookies (browsing behaviour, device data), and from third parties (payment gateways, social login providers).",
      },
      {
        heading: "How we use your information",
        body: "To process orders, deliver products, communicate updates, personalise your experience, prevent fraud, and (with your consent) send marketing communications.",
      },
      {
        heading: "Sharing your information",
        body: "We share data with delivery partners, payment processors, and analytics providers — only what's strictly necessary to fulfil your order. We never sell personal data.",
      },
      {
        heading: "Your rights",
        body: "Under the Sri Lanka Personal Data Protection Act 2022, you can request access, correction, or deletion of your data. Email privacy@maison.lk to exercise these rights.",
      },
      {
        heading: "Cookies",
        body: "We use essential cookies for cart and authentication, plus optional analytics and marketing cookies (Google Analytics, Meta Pixel, TikTok Pixel). Manage preferences anytime via your browser.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      {
        heading: "Acceptance of terms",
        body: "By using maison.lk you agree to these terms. If you do not agree, please do not use the site.",
      },
      {
        heading: "Pricing & availability",
        body: "All prices are in Sri Lankan Rupees and inclusive of VAT. Items are subject to availability. We reserve the right to limit quantities.",
      },
      {
        heading: "Orders",
        body: "An order is accepted when we send a confirmation email. We may decline or cancel an order at our discretion (e.g. pricing errors, suspected fraud).",
      },
      {
        heading: "Intellectual property",
        body: "All content, logos, photography, and code on this site are the property of MAISON and may not be reproduced without written permission.",
      },
      {
        heading: "Limitation of liability",
        body: "To the fullest extent permitted by Sri Lankan law, MAISON's liability is limited to the value of the relevant order.",
      },
    ],
  },
  returns: {
    title: "Returns & Exchanges",
    sections: [
      {
        heading: "14-day returns",
        body: "Free returns within 14 days of delivery. Items must be unworn, unwashed, with original tags and packaging. Sale items are exchange-only.",
      },
      {
        heading: "How to initiate a return",
        body: "Visit Account → Orders, select 'Return', and follow the prompts. Or message us on WhatsApp and we'll arrange a free pickup.",
      },
      {
        heading: "Refund timelines",
        body: "Refunds are processed within 3 business days of receipt. Card refunds take an additional 5-7 days to reflect; Koko/MintPay/Payzy refunds typically within 24 hours.",
      },
      {
        heading: "Exchanges",
        body: "We offer free size and colour exchanges on full-price items, subject to availability. Exchanges are coordinated through our concierge team.",
      },
      {
        heading: "Final sale",
        body: "Underwear, swimwear, and items marked 'Final Sale' cannot be returned for hygiene and inventory reasons.",
      },
    ],
  },
  shipping: {
    title: "Shipping",
    sections: [
      {
        heading: "Delivery timelines",
        body: "Western Province: 1-2 days. Central, Southern, North Western, Sabaragamuwa: 2-4 days. North Central, Eastern, Uva: 3-5 days. Northern Province: 4-7 days.",
      },
      {
        heading: "Shipping fees",
        body: "From LKR 350 (Colombo) to LKR 750 (Mullaitivu). Free islandwide shipping on orders over LKR 25,000. Exact fee shown at checkout based on district.",
      },
      {
        heading: "Cash on Delivery",
        body: "COD is available for orders up to LKR 50,000 in most districts. Eligibility shown automatically at checkout.",
      },
      {
        heading: "Tracking",
        body: "Every order ships with end-to-end tracking. You'll receive WhatsApp and email updates at each stage.",
      },
      {
        heading: "Holidays & weather",
        body: "Delivery may be slightly delayed during public holidays and severe weather. We'll communicate promptly if your order is affected.",
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: policies[slug]?.title ?? "Policy" };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = policies[slug];
  if (!p) return notFound();

  return (
    <div className="container-tight py-12 lg:py-20 max-w-3xl">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Legal</p>
      <h1 className="font-display text-4xl md:text-6xl mb-3">{p.title}</h1>
      <p className="text-sm text-muted-foreground mb-12">
        Last updated: {new Date().toLocaleDateString("en-LK", { dateStyle: "long" })}
      </p>

      <div className="space-y-10">
        {p.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="font-display text-2xl mb-3">{s.heading}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
