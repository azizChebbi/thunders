import { useRunData } from "@/hooks/useRunData";
import { useExecutionStore } from "@/stores/executionStore";
import { useUIStore } from "@/stores/uiStore";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "./components/loading";
import Error from "./components/error";
import Header from "./components/header";
import Filter, { FilterStatus } from "./components/filter";
import FilteredSuites from "./components/filtered-suites";
import { ErrorBoundary } from "react-error-boundary";
import { InvestigationPanel } from "./components/investigation-panel";

export default function RunDetails() {
  const { runId } = useParams<{ runId: string }>();
  const setInitialData = useExecutionStore((store) => store.setInitialData);
  const reset = useExecutionStore((store) => store.reset);
  const resetUI = useUIStore((store) => store.resetUI);
  const { data, isLoading, error } = useRunData(runId);

  // filter state
  const [suiteName, setSuiteName] = useState("");
  const [status, setStatus] = useState<FilterStatus>("all");

  // populate the store: to be extracted to custom hook
  useEffect(() => {
    // if data is nested then we need to normalize it
    // and do this intead: setInitialData(flatten(data))
    if (data) setInitialData(data);
  }, [data, setInitialData]);

  // reset the stores when exiting a run: to be extracted to custom hook
  useEffect(() => {
    return () => {
      reset();
      resetUI();
    };
  }, [reset, resetUI]);

  if (isLoading) return <Loading />;
  if (error) return <Error />;

  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <div className="min-h-screen bg-background flex">
        <div className="flex-1 flex flex-col">
          <Header runId={runId} />
          <Filter status={status} setSuiteName={setSuiteName} setFilterStatus={setStatus} />
          <FilteredSuites name={suiteName} status={status} />
        </div>
        <div className="w-72 border-l border-border bg-card">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="font-medium text-sm">Marked for Investigation</h2>
          </div>
          <InvestigationPanel />
        </div>
      </div>
    </ErrorBoundary>
  );
}
