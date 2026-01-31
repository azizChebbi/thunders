import { create } from "zustand";

interface InvestigationStore {
  markedIds: Set<string>;
  toggleMark: (id: string) => void;
  clearAll: () => void;
}

export const useInvestigationStore = create<InvestigationStore>((set, get) => ({
  markedIds: new Set(),

  toggleMark: (id) =>
    set((state) => {
      const next = new Set(state.markedIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { markedIds: next };
    }),

  isMarked: (id) => get().markedIds.has(id),
  clearAll: () => set({ markedIds: new Set() }),
}));

export const useIsMarked = (id) => useInvestigationStore((store) => store.markedIds.has(id));
