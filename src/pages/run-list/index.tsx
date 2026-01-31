import { useNavigate } from "react-router-dom";
import { mockRuns } from "@/mocks/data";
import { Play, ChevronRight } from "lucide-react";
import { StatusBadge } from "./components/status-badge";

export default function RunsList() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Play className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-xl font-semibold text-foreground">Test Execution Dashboard</h1>
        </div>
      </header>

      <main className="p-6">
        <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Recent Runs</h2>
        <div className="bg-card rounded-lg border border-border overflow-hidden shadow-lg">
          <div className="grid grid-cols-[1fr_180px_100px_24px] gap-4 px-4 py-3 border-b border-border bg-muted/30 text-xs font-medium text-muted-foreground uppercase tracking-wide">
            <span>Run</span>
            <span>Started</span>
            <span>Status</span>
            <span></span>
          </div>
          {mockRuns.map((run) => (
            <div
              key={run.id}
              onClick={() => navigate(`/run/${run.id}`)}
              className="grid grid-cols-[1fr_180px_100px_24px] gap-4 px-4 py-4 border-b border-border last:border-b-0 hover:bg-accent cursor-pointer transition-colors items-center group"
            >
              <div className="flex flex-col gap-1">
                <span className="font-medium text-foreground">{run.name}</span>
                <span className="mono text-xs text-muted-foreground">{run.id}</span>
              </div>
              <span className="text-sm text-secondary-foreground">{new Date(run.startTime).toLocaleString()}</span>
              <StatusBadge status={run.status} />
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
