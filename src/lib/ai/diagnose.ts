import { jobCategories } from "@/content/jobs";
import { requestAiJson } from "@/lib/ai/ai-client";
import { buildPrompt } from "@/lib/ai/prompt-builder";
import { createMockDiagnosis } from "@/lib/diagnosis/mock-diagnosis";
import type { DiagnosisIssue, DiagnosisPriority, DiagnosisSuggestion, RewriteExample } from "@/types/diagnosis";
import type { AiDiagnoseRequest, AiDiagnosisReport } from "@/types/ai";
import type { TargetJobId } from "@/types/start";

const promptVersion = "diagnose.v1";
const minResumeTextLength = 80;
const maxResumeTextLength = 8000;

type JsonRecord = Record<string, unknown>;

export class AiInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiInputError";
  }
}

function getJob(targetJob: TargetJobId) {
  return jobCategories.find((job) => job.id === targetJob) ?? jobCategories[0];
}

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0).map((item) => item.trim()) : [];
}

function asScore(value: unknown, fallback: number) {
  const score = typeof value === "number" ? value : Number(value);
  return Number.isFinite(score) ? Math.max(0, Math.min(100, Math.round(score))) : fallback;
}

function asConfidence(value: unknown) {
  const confidence = typeof value === "number" ? value : Number(value);
  return Number.isFinite(confidence) ? Math.max(0, Math.min(1, confidence)) : 0.68;
}

function asPriority(value: unknown): DiagnosisPriority {
  return value === "high" || value === "medium" || value === "low" ? value : "medium";
}

function normalizeIssues(value: unknown): DiagnosisIssue[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item, index) => {
      const issue = asRecord(item);
      if (!issue) {
        return null;
      }

      const title = asString(issue.title);
      const detail = asString(issue.detail);
      if (!title || !detail) {
        return null;
      }

      return {
        id: asString(issue.id, `issue-${index + 1}`),
        title,
        detail,
        priority: asPriority(issue.priority),
        section: asString(issue.section, "简历内容")
      };
    })
    .filter((item): item is DiagnosisIssue => Boolean(item))
    .slice(0, 6);
}

function normalizeSuggestions(value: unknown, issues: DiagnosisIssue[]): DiagnosisSuggestion[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item, index) => {
      const suggestion = asRecord(item);
      if (!suggestion) {
        return null;
      }

      const title = asString(suggestion.title);
      const action = asString(suggestion.action);
      if (!title || !action) {
        return null;
      }

      return {
        id: asString(suggestion.id, `suggestion-${index + 1}`),
        issueId: asString(suggestion.issueId, issues[index]?.id ?? "issue-1"),
        title,
        action,
        priority: asPriority(suggestion.priority)
      };
    })
    .filter((item): item is DiagnosisSuggestion => Boolean(item))
    .slice(0, 6);
}

function normalizeRewriteExamples(value: unknown): RewriteExample[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item, index) => {
      const example = asRecord(item);
      if (!example) {
        return null;
      }

      const before = asString(example.before);
      const after = asString(example.after);
      if (!before || !after) {
        return null;
      }

      return {
        id: asString(example.id, `rewrite-${index + 1}`),
        before,
        after,
        notes: asStringArray(example.notes)
      };
    })
    .filter((item): item is RewriteExample => Boolean(item))
    .slice(0, 3);
}

function createFallbackDiagnosis(resumeText: string, targetJob: TargetJobId, fallbackReason: string): AiDiagnosisReport {
  const report = createMockDiagnosis(resumeText, targetJob);

  return {
    ...report,
    promptVersion,
    model: "mock",
    confidence: 0.64,
    needsUserVerification: true,
    fallbackReason,
    riskNotes: [
      ...report.riskNotes,
      "AI 服务未配置或暂不可用，当前结果来自 mock fallback。",
      "AI 结果仅供参考，需要用户确认经历、项目、数据和证书真实性。"
    ]
  };
}

function normalizeDiagnosis(value: unknown, targetJob: TargetJobId, model: string): AiDiagnosisReport | null {
  const report = asRecord(value);
  if (!report) {
    return null;
  }

  const scores = asRecord(report.scores);
  const issues = normalizeIssues(report.issues);
  const suggestions = normalizeSuggestions(report.suggestions, issues);
  const rewriteExamples = normalizeRewriteExamples(report.rewriteExamples);

  if (!scores || issues.length === 0 || suggestions.length === 0) {
    return null;
  }

  return {
    id: asString(report.id, `diagnosis-${Date.now()}`),
    targetJob,
    scores: {
      overall: asScore(scores.overall, 70),
      completeness: asScore(scores.completeness, 70),
      expression: asScore(scores.expression, 70),
      jobMatch: asScore(scores.jobMatch, 70)
    },
    issues,
    suggestions,
    rewriteExamples,
    riskNotes: [
      ...asStringArray(report.riskNotes),
      "AI 结果仅供参考，需要用户确认经历、项目、数据和证书真实性。"
    ],
    createdAt: new Date().toISOString(),
    promptVersion,
    model,
    confidence: asConfidence(report.confidence),
    needsUserVerification: true
  };
}

export async function diagnoseResume(request: AiDiagnoseRequest): Promise<AiDiagnosisReport> {
  const resumeText = request.resumeText.trim();
  if (resumeText.length < minResumeTextLength || resumeText.length > maxResumeTextLength) {
    throw new AiInputError("INVALID_RESUME_TEXT_LENGTH");
  }

  const targetJob = getJob(request.targetJob);
  const prompt = await buildPrompt("diagnose.v1.md", {
    resumeText,
    targetJobId: targetJob.id,
    targetJobLabel: targetJob.label,
    targetJobKeywords: targetJob.keywords.join("、")
  });

  const aiResult = await requestAiJson<unknown>(prompt);
  if (!aiResult.ok) {
    return createFallbackDiagnosis(resumeText, request.targetJob, aiResult.reason);
  }

  return normalizeDiagnosis(aiResult.data, request.targetJob, aiResult.model) ?? createFallbackDiagnosis(resumeText, request.targetJob, "invalid_json");
}

export const diagnoseLimits = {
  minResumeTextLength,
  maxResumeTextLength
};
