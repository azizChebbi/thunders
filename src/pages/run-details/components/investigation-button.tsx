import { Flag } from "lucide-react";
import { useInvestigationStore } from "@/stores/investigationStore";

interface InvestigationButtonProps {
  id: string;
}

export function InvestigationButton({ id }: InvestigationButtonProps) {
  const markedIds = useInvestigationStore((store) => store.markedIds);
  const toggleMark = useInvestigationStore((store) => store.toggleMark);
  const isMarked = markedIds.has(id);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleMark(id);
      }}
      className={`p-1 rounded transition-colors ${
        isMarked
          ? "text-investigation bg-investigation/20"
          : "text-muted-foreground hover:text-foreground hover:bg-accent"
      }`}
      title={isMarked ? "Remove from investigation" : "Mark for investigation"}
    >
      <Flag className="w-3.5 h-3.5" />
    </button>
  );
}
