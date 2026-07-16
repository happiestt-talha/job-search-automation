import { supabase } from "@/lib/supabase";
import { Job } from "@/lib/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import StatusBadge from "@/app/components/StatusBadge";
import JobDetailEditor from "@/app/components/JobDetailEditor";

export const dynamic = "force-dynamic";

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: job, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !job) {
    notFound();
  }

  const j = job as Job;

  const hasSalary = j.salary_min || j.salary_max;

  function formatSalary() {
    const currency = j.salary_currency ?? "USD";
    const fmt = (n: number) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(n);

    if (j.salary_min && j.salary_max) return `${fmt(j.salary_min)} – ${fmt(j.salary_max)}`;
    if (j.salary_min) return `From ${fmt(j.salary_min)}`;
    if (j.salary_max) return `Up to ${fmt(j.salary_max)}`;
    return "";
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm text-foreground-muted hover:text-accent transition-colors duration-200 flex items-center gap-1"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Jobs
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content — Left 2/3 */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="glass rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="min-w-0">
                <h1 className="text-2xl font-bold text-foreground leading-tight">
                  {j.title}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-foreground-muted">
                  {j.company_url ? (
                    <a
                      href={j.company_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-foreground hover:text-accent transition-colors duration-200"
                    >
                      {j.company}
                    </a>
                  ) : (
                    <span className="font-semibold text-foreground">
                      {j.company}
                    </span>
                  )}
                  {j.location && (
                    <>
                      <span className="text-border">•</span>
                      <span>{j.location}</span>
                    </>
                  )}
                  {j.remote && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      Remote
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <StatusBadge status={j.status} />
                </div>
              </div>
              {j.job_url && (
                <a
                  href={j.job_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-background-secondary font-semibold text-sm rounded-lg transition-all duration-200 shrink-0"
                >
                  Apply
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {hasSalary && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Salary
                </div>
                <div className="text-sm font-semibold text-success">
                  {formatSalary()}
                </div>
              </div>
            )}
            {j.employment_type && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Type
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {j.employment_type}
                </div>
              </div>
            )}
            {j.experience_level && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Experience
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {j.experience_level}
                </div>
              </div>
            )}
            {j.match_score !== null && j.match_score !== undefined && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Match Score
                </div>
                <div className="text-sm font-semibold">
                  <span
                    className={
                      j.match_score >= 70
                        ? "text-success"
                        : j.match_score >= 40
                          ? "text-warning"
                          : "text-danger"
                    }
                  >
                    {j.match_score}%
                  </span>
                </div>
              </div>
            )}
            {j.visa_sponsorship && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Visa
                </div>
                <div className="text-sm font-semibold text-accent">
                  Sponsorship Available
                </div>
              </div>
            )}
            {j.source && (
              <div className="glass rounded-xl p-4">
                <div className="text-[10px] font-semibold text-foreground-muted uppercase tracking-wider mb-1">
                  Source
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {j.source}
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          {j.tags && j.tags.length > 0 && (
            <div className="glass rounded-xl p-5">
              <div className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-3">
                Tags
              </div>
              <div className="flex flex-wrap gap-2">
                {j.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-accent-muted text-accent border border-accent/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {j.description && (
            <div className="glass rounded-xl p-6">
              <div className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-4">
                Job Description
              </div>
              <div className="prose prose-sm prose-invert max-w-none text-foreground-muted leading-relaxed whitespace-pre-wrap">
                {j.description}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar — Right 1/3 */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <JobDetailEditor job={j} />
          </div>
        </div>
      </div>
    </div>
  );
}
