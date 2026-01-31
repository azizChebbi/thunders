import { ChevronRight } from "lucide-react";
import type { Status } from "@/types";
import { StatusBadge } from "@/pages/run-list/components/status-badge";
import { useAssertionStatus } from "@/hooks/useDerivedStatus";
import { useState } from "react";
import { useExecutionStore } from "@/stores/executionStore";

type Props = {
  id: string;
};

const statuses: Status[] = ["queued", "running", "passed", "failed"];

export function AssertionRow({ id }: Props) {
  const [idx, setIdx] = useState(0);
  const assertion = useExecutionStore((store) => store.assertions[id]);
  const status = useAssertionStatus(assertion.id);
  const updateAssertion = useExecutionStore((store) => store.updateAssertion);

  const handleClick = () => {
    updateAssertion(assertion.id, { status: statuses[idx] });
    setIdx((idx + 1) % 4);
  };

  return (
    <div className={`tree-row pl-28`} onClick={handleClick}>
      <ChevronRight className="w-4 h-4 opacity-0" />
      <span className="mono text-xs text-muted-foreground mr-3 truncate">
        {assertion.id.split("-").slice(-2).join("-")}
      </span>
      <span className="flex-1 text-sm truncate">{assertion.name}</span>
      <StatusBadge status={status || "queued"} />
    </div>
  );
}
