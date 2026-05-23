import Link from "next/link";

export const metadata = { title: "Our Story" };

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[60vh] min-h-[400px] bg-foreground">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=2000&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative h-full container-tight flex flex-col justify-end pb-16 text-white">
          <p className="text-[11px] uppercase tracking-[0.3em] mb-3">Our Story</p>
          <h1 className="heading-display text-5xl md:text-7xl">House of MAISON</h1>
        </div>
      </section>

      <div className="container-tight py-20 max-w-3xl">
        <p className="font-display text-2xl md:text-3xl leading-snug text-balance mb-10">
          MAISON was founded on a simple belief: that modern luxury should feel earned, not advertised.
          Quietly precise. Patiently made. Unapologetically built to last.
        </p>
        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6 text-base leading-relaxed text-muted-foreground">
          <p>
            We started in a small studio in Colombo with three sewing machines and a handful of
            samples. Today, MAISON pieces are produced across twelve ateliers in Italy, Portugal,
            Japan, and Sri Lanka — each chosen for its mastery of a specific craft.
          </p>
          <p>
            Every season we travel, sketch, and source. Every garment is constructed by artisans we
            know by name. Every fit is refined on real bodies, in real conditions, before it ever
            reaches our website.
          </p>
        </div>

        <div id="sustainability" className="mt-20">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Sustainability
          </p>
          <h2 className="heading-display text-3xl md:text-5xl mb-6">Made better, made less.</h2>
          <p className="text-base leading-relaxed text-muted-foreground mb-4">
            We design seasonless wardrobes. We source from mills certified under the Global Organic
            Textile Standard. We deliver in compostable packaging. And we offer free repairs for
            life on every piece you buy.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { v: "12+", l: "Ateliers" },
            { v: "100%", l: "Traceable" },
            { v: "0", l: "Outsourced" },
            { v: "Lifetime", l: "Repairs" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-3xl md:text-4xl">{s.v}</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mt-1">
                {s.l}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t pt-12 text-center">
          <p className="font-display text-2xl md:text-3xl mb-6">
            Discover the new season.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center bg-foreground text-background h-12 px-10 text-[11px] uppercase tracking-[0.25em]"
          >
            Shop The Edit
          </Link>
        </div>
      </div>
    </div>
  );
}
