import { ChevronRight } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useExecutionStore } from "@/stores/executionStore";
import type { Test } from "@/types";
import { useTestStatus } from "@/hooks/useDerivedStatus";
import { StatusBadge } from "@/pages/run-list/components/status-badge";
import { StepRow } from "./step-row";

type Props = {
  id: string;
};

export function TestRow({ id }: Props) {
  const test = useExecutionStore((store) => store.tests[id]);
  const isExpanded = useUIStore((store) => store.expandedTests.has(test.id));
  const status = useTestStatus(test.id);
  const toggleTest = useUIStore((store) => store.toggleTest);

  return (
    <>
      <div className="tree-row pl-8">
        <ChevronRight
          onClick={() => toggleTest(test.id)}
          className={`expand-icon ${isExpanded ? "expand-icon-open" : ""}`}
        />
        <span className="mono text-xs text-muted-foreground w-20 truncate">
          {test.id.split("-").slice(-2).join("-")}
        </span>
        <span className="flex-1 text-sm truncate">{test.name}</span>
        <StatusBadge status={status} />
      </div>
      {isExpanded && test.stepIds.map((id) => <StepRow key={id} id={id} />)}
    </>
  );
}
