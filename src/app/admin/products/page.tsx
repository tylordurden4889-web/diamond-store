"use client";

import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
  const [q, setQ] = useState("");
  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Catalog
          </p>
          <h1 className="font-display text-4xl mt-1">Products</h1>
        </div>
        <Button>
          <Plus className="h-3.5 w-3.5" />
          Add Product
        </Button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="h-4 w-4 absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products by name or SKU..."
            className="pl-7"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-3.5 w-3.5" />
          Filters
        </Button>
      </div>

      <div className="bg-background border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr className="border-b">
              <th className="text-left py-3 px-4">Product</th>
              <th className="text-left py-3 px-4">SKU</th>
              <th className="text-left py-3 px-4">Category</th>
              <th className="text-left py-3 px-4">Price</th>
              <th className="text-left py-3 px-4">Stock</th>
              <th className="text-left py-3 px-4">Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const stock = p.variants.reduce((s, v) => s + v.stock, 0);
              const low = stock < 20;
              return (
                <tr key={p.id} className="border-b last:border-0 hover:bg-accent/30">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="aspect-[4/5] w-10 bg-secondary overflow-hidden">
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{p.sku}</td>
                  <td className="py-3 px-4">{p.category}</td>
                  <td className="py-3 px-4">{formatPrice(p.price)}</td>
                  <td className="py-3 px-4">
                    <span className={low ? "text-amber-600" : ""}>{stock}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-xs underline underline-offset-4">Edit</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {products.length} products
      </p>
    </div>
  );
}
