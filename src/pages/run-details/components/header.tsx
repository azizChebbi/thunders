import { mockRuns } from "@/mocks/data";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header({ runId }: { runId: string }) {
  const run = mockRuns.find((r) => r.id === runId);
  const navigate = useNavigate();
  return (
    <header className="border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/")} className="p-2 hover:bg-accent rounded-md transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="font-semibold">{run?.name ?? "Unknown Run"}</h1>
          <span className="mono text-xs text-muted-foreground">{runId}</span>
        </div>
      </div>
    </header>
  );
}
