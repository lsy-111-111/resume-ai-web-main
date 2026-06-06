import type { TargetJobId } from "@/types/start";

export type DiagnosisPriority = "high" | "medium" | "low";

export type DiagnosisScores = {
  overall: number;
  completeness: number;
  expression: number;
  jobMatch: number;
};

export type DiagnosisIssue = {
  id: string;
  title: string;
  detail: string;
  priority: DiagnosisPriority;
  section: string;
};

export type DiagnosisSuggestion = {
  id: string;
  issueId: string;
  title: string;
  action: string;
  priority: DiagnosisPriority;
};

export type RewriteExample = {
  id: string;
  before: string;
  after: string;
  notes: string[];
};

export type DiagnosisReport = {
  id: string;
  targetJob: TargetJobId;
  scores: DiagnosisScores;
  issues: DiagnosisIssue[];
  suggestions: DiagnosisSuggestion[];
  rewriteExamples: RewriteExample[];
  riskNotes: string[];
  createdAt: string;
};
