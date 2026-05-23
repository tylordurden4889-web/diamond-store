import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  { id: "r1", product: "Atelier Wool Overcoat", customer: "Sahan P.", rating: 5, body: "Quality is exceptional. The wool feels luxurious and the cut is perfect.", approved: true },
  { id: "r2", product: "Heavyweight Box-Fit Hoodie", customer: "Damitha L.", rating: 5, body: "560gsm cotton is the real deal. Worth every rupee.", approved: true },
  { id: "r3", product: "Silk Slip Midi Dress", customer: "Anonymous", rating: 4, body: "Beautiful but fabric is slightly thinner than expected.", approved: false },
];

export default function AdminReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Moderation</p>
        <h1 className="font-display text-4xl mt-1">Reviews</h1>
      </div>

      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="bg-background border p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium">{r.product}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-foreground text-foreground" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">— {r.customer}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-3">{r.body}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`text-[10px] uppercase tracking-[0.2em] px-2 py-1 border text-center ${r.approved ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-yellow-50 text-yellow-700 border-yellow-200"}`}>
                  {r.approved ? "Approved" : "Pending"}
                </span>
                {!r.approved && (
                  <>
                    <Button size="sm">Approve</Button>
                    <Button size="sm" variant="outline">Reject</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
