import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/testimonials";

export default function AdminBannersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Content</p>
          <h1 className="font-display text-4xl mt-1">Banners</h1>
        </div>
        <Button>
          <Plus className="h-3.5 w-3.5" />
          New Banner
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {heroSlides.map((s) => (
          <div key={s.id} className="bg-background border overflow-hidden">
            <div className="aspect-[16/9] bg-secondary">
              <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.eyebrow}</p>
              <p className="font-medium mt-1">
                {s.title} {s.titleAccent}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active
                </span>
                <button className="text-xs underline underline-offset-4">Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
