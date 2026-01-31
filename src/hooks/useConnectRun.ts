// useRealtimeSimulation.ts
import { useEffect } from "react";
import { useExecutionStore } from "@/stores/executionStore";
import type { Status } from "@/types";

// signalr.ts
export class SignalR {
  on(eventName: string, handler: (data: any) => void): () => void {
    const listener = (e: Event) => handler((e as CustomEvent).detail);
    window.addEventListener(eventName, listener);

    // Return unsubscribe
    return () => window.removeEventListener(eventName, listener);
  }

  // Simulate receiving messages
  _emit(eventName: string, data: any): void {
    window.dispatchEvent(new CustomEvent(eventName, { detail: data }));
  }
}

type SignalRUpdate = {
  assertionId: string;
  status: Status;
};

const signalr = new SignalR();

export function useConnectSignalR() {
  const updateAssertion = useExecutionStore((store) => store.updateAssertion);

  useEffect(() => {
    // subscribe
    const unsubscribe = signalr.on("update-assertion", (data: SignalRUpdate) => {
      updateAssertion(data.assertionId, { status: data.status });
    });

    // unsubscribe in the cleanup
    return unsubscribe;
  }, [updateAssertion]);
}

export function useConnectSignalr() {
  const { assertions, updateAssertion } = useExecutionStore();

  useEffect(() => {
    // Subscribe
    const unsubscribe = signalr.on("update-assertion", (data: SignalRUpdate) => {
      updateAssertion(data.assertionId, { status: data.status });
    });

    // Simulate updates
    const assertionIds = Object.keys(assertions).sort();
    let index = 0;

    const intervalId = setInterval(() => {
      if (assertionIds.length === 0) return;

      const assertionId = assertionIds[index];
      index = (index + 1) % assertionIds.length;

      const statuses: Status[] = ["passed", "failed", "running", "queued"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      signalr._emit("update-assertion", { assertionId, status });
    }, 2000);

    return () => {
      clearInterval(intervalId);
      unsubscribe();
    };
  }, [assertions, updateAssertion]);
}
