import type { DiagnosisReport } from "@/types/diagnosis";
import type { Resume, ResumeSectionType } from "@/types/resume";
import type { TargetJobId } from "@/types/start";

export type AiResultMetadata = {
  promptVersion: string;
  model: string;
  createdAt: string;
  confidence: number;
  needsUserVerification: boolean;
  riskNotes: string[];
  fallbackReason?: string;
};

export type AiDiagnoseRequest = {
  resumeText: string;
  targetJob: TargetJobId;
};

export type AiDiagnosisReport = DiagnosisReport & AiResultMetadata;

export type AiRewriteRequest = {
  originalText: string;
  targetJob: TargetJobId;
  sectionType?: ResumeSectionType | "other";
};

export type AiRewriteResponse = AiResultMetadata & {
  originalText: string;
  rewrittenText: string;
  changes: string[];
};

export type AiMatchJobRequest = {
  resume: Resume;
  targetJob: TargetJobId;
};

export type AiMatchJobResponse = AiResultMetadata & {
  targetJob: TargetJobId;
  keywords: string[];
  strengths: string[];
  gaps: string[];
  sectionOrder: ResumeSectionType[];
};
