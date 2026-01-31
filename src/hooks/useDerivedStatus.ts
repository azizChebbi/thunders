import { useExecutionStore } from "@/stores/executionStore";
import { ExecutionData, Status } from "@/types";

const getDerivedStepStatus = ({ store, stepId }: { store: ExecutionData; stepId: string }): Status => {
  const step = store.steps[stepId];
  if (!step) return "queued";
  const assertions = step.assertionIds.map((id) => store.assertions[id]);

  if (assertions.some((assertion) => assertion.status == "failed")) return "failed";
  if (assertions.some((assertion) => assertion.status == "running")) return "running";
  if (assertions.every((assertion) => assertion.status == "passed")) return "passed";

  return "queued";
};

const getDerivedTestStatus = ({ store, testId }: { store: ExecutionData; testId: string }): Status => {
  const test = store.tests[testId];
  if (!test) return "queued";

  if (test.stepIds.some((stepId) => getDerivedStepStatus({ store, stepId }) == "failed")) return "failed";
  if (test.stepIds.some((stepId) => getDerivedStepStatus({ store, stepId }) == "running")) return "running";
  if (test.stepIds.every((stepId) => getDerivedStepStatus({ store, stepId }) == "passed")) return "passed";

  return "queued";
};

export const getDerivedSuiteStatus = ({ store, suiteId }: { store: ExecutionData; suiteId: string }): Status => {
  const suite = store.suites[suiteId];
  if (!suite) return "queued";

  if (suite.testIds.some((testId) => getDerivedTestStatus({ store, testId }) == "failed")) return "failed";
  if (suite.testIds.some((testId) => getDerivedTestStatus({ store, testId }) == "running")) return "running";
  if (suite.testIds.every((testId) => getDerivedTestStatus({ store, testId }) == "passed")) return "passed";

  return "queued";
};

export const useAssertionStatus = (assertionId: string) =>
  useExecutionStore((store) => store.assertions[assertionId].status);
export const useStepStatus = (stepId: string) => useExecutionStore((store) => getDerivedStepStatus({ store, stepId }));
export const useTestStatus = (testId: string) => useExecutionStore((store) => getDerivedTestStatus({ store, testId }));
export const useSuiteStatus = (suiteId: string) =>
  useExecutionStore((store) => getDerivedSuiteStatus({ store, suiteId }));
