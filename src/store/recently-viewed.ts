"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentStore {
  ids: string[];
  add: (id: string) => void;
  clear: () => void;
}

export const useRecentlyViewed = create<RecentStore>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => {
        const filtered = get().ids.filter((i) => i !== id);
        set({ ids: [id, ...filtered].slice(0, 10) });
      },
      clear: () => set({ ids: [] }),
    }),
    { name: "maison-recent" },
  ),
);
