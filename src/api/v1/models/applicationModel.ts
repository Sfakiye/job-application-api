export type ApplicationStage =
  | "Not Applied"
  | "Applied"
  | "First Interview"
  | "Second Interview"
  | "Assessment"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

export type JobLevel = "Internship" | "Entry" | "Junior" | "Mid" | "Senior" | "Lead";
export type WorkMode = "Onsite" | "Hybrid" | "Remote";

export interface JobApplication {
  id: string;
  userId: string;
  companyId: string;
  jobTitle: string;
  jobLocation?: string;
  jobPostingUrl?: string;
  description?: string;
  level?: JobLevel;
  mode?: WorkMode;
  stage: ApplicationStage;
  postingDate?: string;
  appliedDate?: string;
  notes?: string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateApplicationInput = Pick<
  JobApplication,
  "companyId" | "jobTitle"
> &
  Partial<
    Pick<
      JobApplication,
      | "jobLocation"
      | "jobPostingUrl"
      | "description"
      | "level"
      | "mode"
      | "stage"
      | "postingDate"
      | "appliedDate"
      | "notes"
    >
  >;

export type UpdateApplicationInput = Partial<CreateApplicationInput> &
  Partial<Pick<JobApplication, "isArchived">>;