import type { Run, ExecutionData, Status } from "@/types";

// Generate mock runs
export const mockRuns: Run[] = [
  { id: "run-1", name: "E2E - Main Flow", startTime: "2025-01-24T10:30:00Z", status: "running" },
  { id: "run-2", name: "Integration Tests", startTime: "2025-01-24T09:15:00Z", status: "passed" },
  { id: "run-3", name: "Regression Suite", startTime: "2025-01-24T08:00:00Z", status: "failed" },
  { id: "run-4", name: "Smoke Tests", startTime: "2025-01-23T22:45:00Z", status: "passed" },
  { id: "run-5", name: "Performance Tests", startTime: "2025-01-23T18:30:00Z", status: "queued" },
];

// Generate normalized mock data for a run
export function generateMockExecutionData(runId: string): ExecutionData {
  const suites: ExecutionData["suites"] = {};
  const tests: ExecutionData["tests"] = {};
  const steps: ExecutionData["steps"] = {};
  const assertions: ExecutionData["assertions"] = {};

  const suiteCount = 50; // Simulating many suites
  const testsPerSuite = 2;
  const stepsPerTest = 3;
  const assertionsPerStep = 2;

  const statuses: Status[] = ["queued", "running", "passed", "failed"];

  for (let s = 0; s < suiteCount; s++) {
    const suiteId = `${runId}-suite-${s}`;
    const testIds: string[] = [];

    for (let t = 0; t < testsPerSuite; t++) {
      const testId = `${suiteId}-test-${t}`;
      const stepIds: string[] = [];

      for (let st = 0; st < stepsPerTest; st++) {
        const stepId = `${testId}-step-${st}`;
        const assertionIds: string[] = [];

        for (let a = 0; a < assertionsPerStep; a++) {
          const assertionId = `${stepId}-assertion-${a}`;
          assertions[assertionId] = {
            id: assertionId,
            name: `Assertion ${a + 1}: Verify condition ${a}`,
            status: statuses[Math.floor(Math.random() * statuses.length)],
          };
          assertionIds.push(assertionId);
        }

        steps[stepId] = {
          id: stepId,
          name: `Step ${st + 1}: Execute action ${st}`,
          testId,
          assertionIds,
        };
        stepIds.push(stepId);
      }

      tests[testId] = {
        id: testId,
        name: `Test ${t + 1}: Validate feature ${t}`,
        suiteId,
        stepIds,
      };
      testIds.push(testId);
    }

    suites[suiteId] = {
      id: suiteId,
      name: `Suite ${s + 1}: ${getSuiteName(s)}`,
      testIds,
    };
  }

  return { suites, tests, steps, assertions };
}

function getSuiteName(index: number): string {
  const names = [
    "Authentication",
    "Authorization",
    "User Management",
    "Dashboard",
    "Reports",
    "Settings",
    "Notifications",
    "Search",
    "Filters",
    "Export",
    "Import",
    "API Gateway",
    "Database",
    "Cache",
    "Queue",
    "Webhooks",
    "Integrations",
    "Billing",
    "Subscriptions",
    "Analytics",
  ];
  return names[index % names.length] + " Module";
}
