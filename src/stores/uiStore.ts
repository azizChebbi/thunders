import { create } from "zustand";
import type { Status } from "@/types";

interface UIStore {
  expandedSuites: Set<string>;
  expandedTests: Set<string>;
  expandedSteps: Set<string>;

  toggleSuite: (id: string) => void;
  toggleTest: (id: string) => void;
  toggleStep: (id: string) => void;

  resetUI: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  expandedSuites: new Set(),
  expandedTests: new Set(),
  expandedSteps: new Set(),

  toggleSuite: (id) =>
    set((state) => {
      const next = new Set(state.expandedSuites);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { expandedSuites: next };
    }),

  toggleTest: (id) =>
    set((state) => {
      const next = new Set(state.expandedTests);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { expandedTests: next };
    }),

  toggleStep: (id) =>
    set((state) => {
      const next = new Set(state.expandedSteps);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { expandedSteps: next };
    }),

  resetUI: () =>
    set({
      expandedSuites: new Set(),
      expandedTests: new Set(),
      expandedSteps: new Set(),
    }),
}));
