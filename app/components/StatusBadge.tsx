import { JobStatus } from "@/lib/types";

const statusColors: Record<JobStatus, string> = {
  New: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Saved: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  Applied: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  Interview: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  Offer: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Rejected: "bg-red-500/15 text-red-400 border-red-500/30",
  Archived: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

export default function StatusBadge({ status }: { status: JobStatus | null }) {
  const s = status ?? "New";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border badge-pulse transition-shadow duration-200 ${statusColors[s]}`}
    >
      {s}
    </span>
  );
}
