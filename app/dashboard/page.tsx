import { supabase } from "@/lib/supabase";
import { JOB_STATUSES, JobStatus } from "@/lib/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

const statusColors: Record<JobStatus, string> = {
  New: "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400",
  Saved: "from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-400",
  Applied: "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
  Interview: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-400",
  Offer: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400",
  Rejected: "from-red-500/20 to-red-600/10 border-red-500/30 text-red-400",
  Archived: "from-slate-500/20 to-slate-600/10 border-slate-500/30 text-slate-400",
};

const statusEmoji: Record<JobStatus, string> = {
  New: "✨",
  Saved: "📌",
  Applied: "📤",
  Interview: "🎯",
  Offer: "🎉",
  Rejected: "❌",
  Archived: "📦",
};

export default async function DashboardPage() {
  const { data: jobs, error } = await supabase.from("jobs").select("status");

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass rounded-xl p-12 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-danger text-lg font-medium">Failed to load dashboard data</p>
          <p className="text-foreground-muted text-sm mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  const allJobs = jobs ?? [];
  const total = allJobs.length;

  // Count jobs per status
  const counts: Record<string, number> = {};
  for (const s of JOB_STATUSES) counts[s] = 0;
  for (const job of allJobs) {
    const st = job.status ?? "New";
    counts[st] = (counts[st] || 0) + 1;
  }

  const maxCount = Math.max(...Object.values(counts), 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-foreground-muted mt-1">
          Overview of your job application pipeline
        </p>
      </div>

      {/* Total Count */}
      <div className="glass rounded-xl p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-accent/15 flex items-center justify-center">
            <span className="text-2xl">💼</span>
          </div>
          <div>
            <div className="text-3xl font-bold text-foreground">{total}</div>
            <div className="text-sm text-foreground-muted">Total Jobs Tracked</div>
          </div>
        </div>
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {JOB_STATUSES.map((status, i) => (
          <div
            key={status}
            className={`relative overflow-hidden rounded-xl border bg-gradient-to-br p-5 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg ${statusColors[status]}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{statusEmoji[status]}</span>
              <span className="text-2xl font-bold">{counts[status]}</span>
            </div>
            <div className="text-sm font-semibold">{status}</div>
            {total > 0 && (
              <div className="text-xs opacity-70 mt-0.5">
                {Math.round((counts[status] / total) * 100)}% of total
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="glass rounded-xl p-6">
        <div className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-6">
          Jobs by Status
        </div>
        <div className="space-y-4">
          {JOB_STATUSES.map((status) => {
            const pct = maxCount > 0 ? (counts[status] / maxCount) * 100 : 0;
            return (
              <div key={status} className="flex items-center gap-4">
                <div className="w-20 text-sm font-medium text-foreground-muted shrink-0">
                  {status}
                </div>
                <div className="flex-1 h-8 bg-background-secondary rounded-lg overflow-hidden">
                  <div
                    className={`h-full rounded-lg bg-gradient-to-r transition-all duration-700 ease-out flex items-center justify-end pr-2 ${
                      status === "New"
                        ? "from-blue-600 to-blue-400"
                        : status === "Saved"
                          ? "from-purple-600 to-purple-400"
                          : status === "Applied"
                            ? "from-amber-600 to-amber-400"
                            : status === "Interview"
                              ? "from-cyan-600 to-cyan-400"
                              : status === "Offer"
                                ? "from-emerald-600 to-emerald-400"
                                : status === "Rejected"
                                  ? "from-red-600 to-red-400"
                                  : "from-slate-600 to-slate-400"
                    }`}
                    style={{ width: `${Math.max(pct, counts[status] > 0 ? 8 : 0)}%` }}
                  >
                    {counts[status] > 0 && (
                      <span className="text-xs font-bold text-white drop-shadow">
                        {counts[status]}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick link back */}
      <div className="mt-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-background-secondary font-semibold text-sm rounded-lg transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          View All Jobs
        </Link>
      </div>
    </div>
  );
}
