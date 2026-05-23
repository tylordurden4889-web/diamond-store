import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-tight py-32 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">404</p>
      <h1 className="font-display text-5xl md:text-7xl mb-6">This page doesn't exist.</h1>
      <p className="text-muted-foreground max-w-md mx-auto mb-10">
        The link may be broken, or the piece may have moved on. Let's get you back to the latest collections.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/"
          className="bg-foreground text-background h-12 px-10 inline-flex items-center text-[11px] uppercase tracking-[0.25em]"
        >
          Home
        </Link>
        <Link
          href="/shop"
          className="border border-foreground h-12 px-10 inline-flex items-center text-[11px] uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-colors"
        >
          Shop All
        </Link>
      </div>
    </div>
  );
}
