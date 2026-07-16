export type JobStatus =
  | "New"
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Archived";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string | null;
  country: string | null;
  remote: boolean | null;
  job_url: string | null;
  company_url: string | null;
  description: string | null;
  source: string | null;
  source_job_id: string | null;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  employment_type: string | null;
  experience_level: string | null;
  visa_sponsorship: boolean | null;
  date_posted: string | null;
  date_scraped: string | null;
  status: JobStatus | null;
  notes: string | null;
  rating: number | null;
  match_score: number | null;
  tags: string[] | null;
  created_at: string | null;
  updated_at: string | null;
}

export const JOB_STATUSES: JobStatus[] = [
  "New",
  "Saved",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
  "Archived",
];
