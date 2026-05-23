export const metadata = { title: "Size Guide" };

const tops = [
  { size: "XS", chest: "86-90", waist: "70-74", hip: "88-92" },
  { size: "S", chest: "91-95", waist: "75-79", hip: "93-97" },
  { size: "M", chest: "96-100", waist: "80-84", hip: "98-102" },
  { size: "L", chest: "101-105", waist: "85-89", hip: "103-107" },
  { size: "XL", chest: "106-112", waist: "90-96", hip: "108-114" },
  { size: "XXL", chest: "113-120", waist: "97-104", hip: "115-122" },
];

const shoes = [
  { uk: "UK 6", eu: "EU 39", us: "US 7", cm: "25.0" },
  { uk: "UK 7", eu: "EU 40", us: "US 8", cm: "25.7" },
  { uk: "UK 8", eu: "EU 42", us: "US 9", cm: "26.5" },
  { uk: "UK 9", eu: "EU 43", us: "US 10", cm: "27.3" },
  { uk: "UK 10", eu: "EU 44", us: "US 11", cm: "28.0" },
  { uk: "UK 11", eu: "EU 45", us: "US 12", cm: "28.8" },
  { uk: "UK 12", eu: "EU 46", us: "US 13", cm: "29.5" },
];

export default function SizeGuidePage() {
  return (
    <div className="container-tight py-12 lg:py-20 max-w-4xl">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Reference</p>
      <h1 className="font-display text-4xl md:text-6xl mb-12">Size Guide</h1>

      <section className="mb-16">
        <h2 className="font-display text-2xl mb-6">Tops & outerwear (cm)</h2>
        <div className="overflow-x-auto border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-[11px] uppercase tracking-[0.2em]">
                <th className="text-left p-4">Size</th>
                <th className="text-left p-4">Chest</th>
                <th className="text-left p-4">Waist</th>
                <th className="text-left p-4">Hip</th>
              </tr>
            </thead>
            <tbody>
              {tops.map((r) => (
                <tr key={r.size} className="border-t">
                  <td className="p-4 font-medium">{r.size}</td>
                  <td className="p-4">{r.chest}</td>
                  <td className="p-4">{r.waist}</td>
                  <td className="p-4">{r.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl mb-6">Footwear</h2>
        <div className="overflow-x-auto border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary text-[11px] uppercase tracking-[0.2em]">
                <th className="text-left p-4">UK</th>
                <th className="text-left p-4">EU</th>
                <th className="text-left p-4">US</th>
                <th className="text-left p-4">Foot length (cm)</th>
              </tr>
            </thead>
            <tbody>
              {shoes.map((r) => (
                <tr key={r.uk} className="border-t">
                  <td className="p-4 font-medium">{r.uk}</td>
                  <td className="p-4">{r.eu}</td>
                  <td className="p-4">{r.us}</td>
                  <td className="p-4">{r.cm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-12 text-sm text-muted-foreground">
        Between sizes? We typically recommend sizing up for outerwear and down for slim fits.
        Reach out via WhatsApp for a personal recommendation.
      </p>
    </div>
  );
}
