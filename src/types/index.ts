export type Status = "queued" | "running" | "passed" | "failed";

export interface Run {
  id: string;
  name: string;
  startTime: string;
  status: Status;
}

export interface Suite {
  id: string;
  name: string;
  testIds: string[];
}

export interface Test {
  id: string;
  name: string;
  suiteId: string;
  stepIds: string[];
}

export interface Step {
  id: string;
  name: string;
  testId: string;
  assertionIds: string[];
}

export interface Assertion {
  id: string;
  name: string;
  status: Status;
}

// Normalized state shape
// Here we are using Records instead of plain arrays for a quick lookup O(1)
export interface ExecutionData {
  suites: Record<string, Suite>;
  tests: Record<string, Test>;
  steps: Record<string, Step>;
  assertions: Record<string, Assertion>;
}
