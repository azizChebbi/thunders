import { ChevronRight } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useExecutionStore } from "@/stores/executionStore";
import type { Step } from "@/types";
import { AssertionRow } from "./assertion-row";
import { StatusBadge } from "@/pages/run-list/components/status-badge";
import { useStepStatus } from "@/hooks/useDerivedStatus";

type Props = {
  id: string;
};

export function StepRow({ id }: Props) {
  const step = useExecutionStore((store) => store.steps[id]);
  const status = useStepStatus(step.id);
  const isExpanded = useUIStore((store) => store.expandedSteps.has(id));
  const toggleStep = useUIStore((store) => store.toggleStep);

  return (
    <>
      <div className={`tree-row pl-16`}>
        <ChevronRight
          onClick={() => toggleStep(step.id)}
          className={`expand-icon ${isExpanded ? "expand-icon-open" : ""}`}
        />
        <span className="mono text-xs text-muted-foreground w-16 truncate">
          {step.id.split("-").slice(-2).join("-")}
        </span>
        <span className="flex-1 text-sm truncate">{step.name}</span>
        <StatusBadge status={status || "queued"} />
      </div>
      {isExpanded && step.assertionIds.map((id) => <AssertionRow key={id} id={id} />)}
    </>
  );
}
