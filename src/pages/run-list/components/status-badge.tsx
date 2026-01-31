import type { Status } from "@/types";

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-${status}`}>
      <StatusDot status={status} />
      {status}
    </span>
  );
}

function StatusDot({ status }: { status: Status }) {
  const baseClass = "w-2 h-2 rounded-full";
  const statusClass = {
    passed: "bg-status-passed",
    failed: "bg-status-failed",
    running: "bg-status-running animate-pulse",
    queued: "bg-status-queued",
  }[status];

  return <span className={`${baseClass} ${statusClass}`} />;
}
