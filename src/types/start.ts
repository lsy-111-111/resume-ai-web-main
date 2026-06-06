import type { jobCategories, userStages } from "@/content/jobs";

export type ResumeEntryType = "check" | "build";

export type UserStageId = (typeof userStages)[number]["id"];

export type TargetJobId = (typeof jobCategories)[number]["id"];

export type StartDraft = {
  entryType: ResumeEntryType;
  userStage: UserStageId;
  targetJob: TargetJobId;
  source: "start";
  createdAt: string;
  updatedAt: string;
};
