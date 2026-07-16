import { supabase } from "@/lib/supabase";
import { Job } from "@/lib/types";
import JobListClient from "./components/JobListClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*")
    .order("date_posted", { ascending: false });

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass rounded-xl p-12 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-danger text-lg font-medium">
            Failed to load jobs
          </p>
          <p className="text-foreground-muted text-sm mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  const allJobs: Job[] = jobs ?? [];

  // Collect unique non-null sources for the filter dropdown
  const sources = [
    ...new Set(allJobs.map((j) => j.source).filter(Boolean)),
  ] as string[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Jobs</h1>
        <p className="text-foreground-muted mt-1">
          Track and manage your job applications
        </p>
      </div>
      <JobListClient jobs={allJobs} sources={sources} />
    </div>
  );
}
