import type { ResumeTemplateId } from "@/content/templates";

export type ResumeSectionType = "internships" | "projects" | "campusExperiences";

export type ResumeBasicInfo = {
  name: string;
  phone: string;
  email: string;
  school: string;
  major: string;
  degree: string;
  graduationDate: string;
  location: string;
};

export type ResumeTarget = {
  jobTitle: string;
  industry: string;
  city: string;
  stage: string;
  keywords: string[];
};

export type EducationItem = {
  id: string;
  school: string;
  major: string;
  degree: string;
  startDate: string;
  endDate: string;
  highlights: string;
};

export type ExperienceItem = {
  id: string;
  organization: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  result: string;
};

export type SkillItem = {
  id: string;
  name: string;
  level: string;
};

export type CertificateItem = {
  id: string;
  name: string;
  issuedBy: string;
  issuedAt: string;
};

export type DiagnosisSummary = {
  score: number | null;
  topIssues: string[];
  updatedAt: string | null;
};

export type Resume = {
  basicInfo: ResumeBasicInfo;
  target: ResumeTarget;
  education: EducationItem[];
  internships: ExperienceItem[];
  projects: ExperienceItem[];
  campusExperiences: ExperienceItem[];
  skills: SkillItem[];
  certificates: CertificateItem[];
  templateId: ResumeTemplateId;
  diagnosisSummary: DiagnosisSummary;
  updatedAt: string;
};
