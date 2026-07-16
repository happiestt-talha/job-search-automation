"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Job, JOB_STATUSES } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function JobListClient({
  jobs,
  sources,
}: {
  jobs: Job[];
  sources: string[];
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sourceFilter, setSourceFilter] = useState<string>("All");

  const filtered = useMemo(() => {
    let result = jobs;

    if (statusFilter !== "All") {
      result = result.filter((j) => j.status === statusFilter);
    }
    if (sourceFilter !== "All") {
      result = result.filter((j) => j.source === sourceFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q)
      );
    }

    return result;
  }, [jobs, search, statusFilter, sourceFilter]);

  return (
    <div className="animate-fade-in">
      {/* Filter Bar */}
      <div className="glass rounded-xl p-4 mb-6 flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by title or company…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-background-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 cursor-pointer"
        >
          <option value="All">All Statuses</option>
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Source Filter */}
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="px-4 py-2.5 bg-background-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all duration-200 cursor-pointer"
        >
          <option value="All">All Sources</option>
          {sources.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-sm text-foreground-muted">
        Showing{" "}
        <span className="text-foreground font-semibold">{filtered.length}</span>{" "}
        of {jobs.length} jobs
      </div>

      {/* Job Table */}
      {filtered.length === 0 ? (
        <div className="glass rounded-xl p-16 text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-foreground-muted text-lg">
            No jobs match your filters.
          </p>
          <p className="text-foreground-muted text-sm mt-1">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">
                    Title
                  </th>
                  <th className="text-left py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">
                    Company
                  </th>
                  <th className="text-left py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider hidden md:table-cell">
                    Location
                  </th>
                  <th className="text-left py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider hidden lg:table-cell">
                    Posted
                  </th>
                  <th className="py-3.5 px-4 text-xs font-semibold text-foreground-muted uppercase tracking-wider text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filtered.map((job, i) => (
                  <tr
                    key={job.id}
                    className="hover:bg-surface-hover transition-colors duration-150 group"
                    style={{ animationDelay: `${i * 20}ms` }}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-foreground group-hover:text-accent transition-colors duration-200 truncate max-w-[250px]">
                        {job.title}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-foreground-muted">
                      {job.company}
                    </td>
                    <td className="py-3.5 px-4 text-foreground-muted hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        {job.remote && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            Remote
                          </span>
                        )}
                        <span className="truncate max-w-[150px]">
                          {job.location || "—"}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={job.status} />
                    </td>
                    <td className="py-3.5 px-4 text-foreground-muted hidden lg:table-cell">
                      {job.date_posted
                        ? new Date(job.date_posted).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )
                        : "—"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        href={`/jobs/${job.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-accent hover:bg-accent-muted transition-all duration-200"
                      >
                        View
                        <svg
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
