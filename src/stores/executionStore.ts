import { create } from "zustand";
import { createWithEqualityFn } from "zustand/traditional";
import type { Assertion, ExecutionData } from "@/types";

interface ExecutionStore extends ExecutionData {
  setInitialData: (data: ExecutionData) => void;
  updateAssertion: (id: string, updates: Partial<Assertion>) => void;
  reset: () => void;
}

const initialState: ExecutionData = {
  suites: {},
  tests: {},
  steps: {},
  assertions: {},
};

export const useExecutionStore = createWithEqualityFn<ExecutionStore>((set) => ({
  ...initialState,

  setInitialData: (data) => set(data),

  updateAssertion: (id, updates) =>
    set((state) => ({
      assertions: {
        // same object references, therefore sibling assertions won't rerender
        ...state.assertions,
        [id]: { ...state.assertions[id], ...updates },
      },
    })),

  reset: () => set(initialState),
}));
