import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[80vh] grid lg:grid-cols-2">
      <div className="relative hidden lg:block bg-foreground">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
        <div className="relative h-full p-12 flex flex-col justify-between text-white">
          <Link href="/" className="font-display text-2xl tracking-[0.3em]">MAISON</Link>
          <div>
            <p className="font-display text-4xl xl:text-5xl text-balance leading-tight">
              Modern luxury,<br />
              made for you.
            </p>
            <p className="mt-4 text-white/70 text-sm max-w-md">
              Join the MAISON community and unlock early access to drops, members-only previews, and 10% off your first order.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden font-display text-xl tracking-[0.3em] block mb-10 text-center">
            MAISON
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
