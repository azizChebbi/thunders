import { useQuery } from "@tanstack/react-query";
import { generateMockExecutionData } from "@/mocks/data";
import type { ExecutionData } from "@/types";

async function fetchRunData(runId: string): Promise<ExecutionData> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return generateMockExecutionData(runId);
}

export function useRunData(runId: string) {
  return useQuery({
    queryKey: ["run", runId],
    queryFn: () => fetchRunData(runId),
    enabled: !!runId,
  });
}
