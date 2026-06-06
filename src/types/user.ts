import type { Resume } from "./resume";

export type DashboardResume = {
  id: string;
  title: string;
  targetJob: string;
  templateId: Resume["templateId"];
  diagnosisScore: number | null;
  updatedAt: string;
  createdAt: string;
};

export type DashboardVersion = {
  id: string;
  resumeId: string;
  name: string;
  targetJob: string;
  templateId: Resume["templateId"];
  updatedAt: string;
  createdAt: string;
};

export type DashboardData = {
  email: string | null;
  resumes: DashboardResume[];
  versions: DashboardVersion[];
};
