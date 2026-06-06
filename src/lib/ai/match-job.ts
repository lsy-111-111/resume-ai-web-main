import { jobCategories } from "@/content/jobs";
import { requestAiJson } from "@/lib/ai/ai-client";
import { buildPrompt } from "@/lib/ai/prompt-builder";
import type { AiMatchJobRequest, AiMatchJobResponse } from "@/types/ai";
import type { Resume, ResumeSectionType } from "@/types/resume";
import type { TargetJobId } from "@/types/start";

const promptVersion = "match-job.v1";
const allowedSectionOrder: ResumeSectionType[] = ["internships", "projects", "campusExperiences"];

type JsonRecord = Record<string, unknown>;

function getJob(targetJob: TargetJobId) {
  return jobCategories.find((job) => job.id === targetJob) ?? jobCategories[0];
}

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0).map((item) => item.trim()) : [];
}

function asConfidence(value: unknown) {
  const confidence = typeof value === "number" ? value : Number(value);
  return Number.isFinite(confidence) ? Math.max(0, Math.min(1, confidence)) : 0.65;
}

function redactResumeForPrompt(resume: Resume) {
  return {
    basicInfo: {
      school: resume.basicInfo.school,
      major: resume.basicInfo.major,
      degree: resume.basicInfo.degree,
      graduationDate: resume.basicInfo.graduationDate,
      location: resume.basicInfo.location
    },
    target: resume.target,
    education: resume.education,
    internships: resume.internships,
    projects: resume.projects,
    campusExperiences: resume.campusExperiences,
    skills: resume.skills,
    certificates: resume.certificates,
    templateId: resume.templateId,
    diagnosisSummary: resume.diagnosisSummary
  };
}

function fallbackMatch(targetJob: TargetJobId, fallbackReason: string): AiMatchJobResponse {
  const job = getJob(targetJob);

  return {
    targetJob,
    keywords: [...job.keywords],
    strengths: ["已保留简历原有经历，建议优先突出与目标岗位相关的项目或校园经历。"],
    gaps: ["建议补充：每段经历的动作、方法、产出物和可验证结果。"],
    sectionOrder: ["projects", "internships", "campusExperiences"],
    promptVersion,
    model: "mock",
    createdAt: new Date().toISOString(),
    confidence: 0.6,
    needsUserVerification: true,
    fallbackReason,
    riskNotes: ["AI 服务未配置或暂不可用，当前结果来自 mock fallback。", "岗位匹配建议仅供参考，不代表招聘结果。"]
  };
}

function normalizeSectionOrder(value: unknown): ResumeSectionType[] {
  const sectionOrder = asStringArray(value).filter((item): item is ResumeSectionType => allowedSectionOrder.includes(item as ResumeSectionType));
  return sectionOrder.length ? sectionOrder : ["projects", "internships", "campusExperiences"];
}

function normalizeMatch(value: unknown, targetJob: TargetJobId, model: string): AiMatchJobResponse | null {
  const response = asRecord(value);
  if (!response) {
    return null;
  }

  return {
    targetJob,
    keywords: asStringArray(response.keywords),
    strengths: asStringArray(response.strengths),
    gaps: asStringArray(response.gaps),
    sectionOrder: normalizeSectionOrder(response.sectionOrder),
    promptVersion,
    model,
    createdAt: new Date().toISOString(),
    confidence: asConfidence(response.confidence),
    needsUserVerification: true,
    riskNotes: [...asStringArray(response.riskNotes), "岗位匹配建议仅供参考，不代表招聘结果。"]
  };
}

export async function matchJob(request: AiMatchJobRequest): Promise<AiMatchJobResponse> {
  const targetJob = getJob(request.targetJob);
  const prompt = await buildPrompt("match-job.v1.md", {
    resumeJson: JSON.stringify(redactResumeForPrompt(request.resume)),
    targetJobId: targetJob.id,
    targetJobLabel: targetJob.label,
    targetJobKeywords: targetJob.keywords.join("、")
  });

  const aiResult = await requestAiJson<unknown>(prompt);
  if (!aiResult.ok) {
    return fallbackMatch(request.targetJob, aiResult.reason);
  }

  return normalizeMatch(aiResult.data, request.targetJob, aiResult.model) ?? fallbackMatch(request.targetJob, "invalid_json");
}
