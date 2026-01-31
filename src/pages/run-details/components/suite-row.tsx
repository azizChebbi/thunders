import { useSuiteStatus } from "@/hooks/useDerivedStatus";
import { StatusBadge } from "@/pages/run-list/components/status-badge";
import { useExecutionStore } from "@/stores/executionStore";
import { useUIStore } from "@/stores/uiStore";
import { Suite as SuiteType } from "@/types";
import { ChevronRight } from "lucide-react";
import { type RowComponentProps } from "react-window";
import { TestRow } from "./test-row";
import { InvestigationButton } from "./investigation-button";
import { useIsMarked } from "@/stores/investigationStore";

type Props = {
  suites: SuiteType[];
};

export default function SuiteRow({ suites, index, style }: RowComponentProps<Props>) {
  const suite = suites[index];
  const isExpanded = useUIStore((store) => store.expandedSuites.has(suite.id));
  const status = useSuiteStatus(suite.id);
  const isMarked = useIsMarked(suite.id);
  const toggleSuite = useUIStore((store) => store.toggleSuite);

  return (
    <div style={style}>
      <div className={`tree-row ${isMarked ? "investigation-marker" : ""}`}>
        <ChevronRight
          onClick={() => toggleSuite(suite.id)}
          className={`expand-icon ${isExpanded ? "expand-icon-open" : ""}`}
        />
        <span className="mono text-xs text-muted-foreground w-24 truncate">
          {suite.id.split("-").slice(-2).join("-")}
        </span>
        <span className="flex-1 font-medium truncate">{suite.name}</span>
        <span className="text-xs text-muted-foreground mr-2">{suite.testIds.length} tests</span>
        <InvestigationButton id={suite.id} />
        <StatusBadge status={status} />
      </div>
      {isExpanded && suite.testIds.map((id) => <TestRow key={id} id={id} />)}
    </div>
  );
}
