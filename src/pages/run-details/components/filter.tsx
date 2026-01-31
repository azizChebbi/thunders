import { Status } from "@/types";
import { Search } from "lucide-react";
import { useDebounceCallback } from "usehooks-ts";

export type FilterStatus = Status | "all";
type Props = {
  setSuiteName: React.Dispatch<React.SetStateAction<string>>;
  status: FilterStatus;
  setFilterStatus: React.Dispatch<React.SetStateAction<FilterStatus>>;
};

const statuses: FilterStatus[] = ["all", "passed", "failed", "running", "queued"];

export default function Filter({ setSuiteName, status: filterStatus, setFilterStatus }: Props) {
  const debouncedCallback = useDebounceCallback(setSuiteName, 1000);
  return (
    <div className="flex items-center gap-4 p-4 border-b border-border">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Filter suites by name..."
          defaultValue={""}
          onChange={(e) => debouncedCallback(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-secondary text-sm rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>
      <div className="flex items-center gap-1">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filterStatus === status
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {status === "all" ? "All" : status}
          </button>
        ))}
      </div>
    </div>
  );
}
