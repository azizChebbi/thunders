import { Flag, X } from "lucide-react";
import { useInvestigationStore } from "@/stores/investigationStore";
import { useExecutionStore } from "@/stores/executionStore";

export function InvestigationPanel() {
  const { markedIds, toggleMark, clearAll } = useInvestigationStore();
  const suites = useExecutionStore((store) => store.suites);

  const markedItems = Array.from(markedIds)
    .map((id) => (suites[id] == null ? null : { id, type: "Suite", name: suites[id].name }))
    .filter(Boolean);

  if (markedItems.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground text-sm">
        <Flag className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p>No items marked for investigation</p>
        <p className="text-xs mt-1">Click the flag icon on any item to mark it</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-sm">
          {markedItems.length} item{markedItems.length > 1 ? "s" : ""} marked
        </h3>
        <button onClick={clearAll} className="text-xs text-muted-foreground hover:text-foreground">
          Clear all
        </button>
      </div>
      <div className="space-y-2">
        {markedItems.map((item) => (
          <div
            key={item!.id}
            className="flex items-center gap-2 p-2 bg-investigation/10 border border-investigation/30 rounded-md"
          >
            <span className="text-xs text-investigation font-medium">{item!.type}</span>
            <span className="flex-1 text-sm truncate">{item!.name}</span>
            <button onClick={() => toggleMark(item!.id)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
