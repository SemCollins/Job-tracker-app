export type JobStatus = "Applied" | "Interviewing" | "Offer" | "Rejected";

export interface Job {
  id: string;
  company: string;
  title: string;
  status: JobStatus;
  date: string; // ISO date string
  notes?: string;
}
