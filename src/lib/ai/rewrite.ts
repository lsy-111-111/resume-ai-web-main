import { jobCategories } from "@/content/jobs";
import { requestAiJson } from "@/lib/ai/ai-client";
import { buildPrompt } from "@/lib/ai/prompt-builder";
import type { AiRewriteRequest, AiRewriteResponse } from "@/types/ai";
import type { TargetJobId } from "@/types/start";

const promptVersion = "rewrite-experience.v1";
const maxOriginalTextLength = 2000;

type JsonRecord = Record<string, unknown>;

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

function asConfidence(value: unknown) {
  const confidence = typeof value === "number" ? value : Number(value);
  return Number.isFinite(confidence) ? Math.max(0, Math.min(1, confidence)) : 0.66;
}

function fallbackRewrite(originalText: string, fallbackReason: string): AiRewriteResponse {
  const rewrittenText = originalText.trim()
    ? `${originalText.trim()}\n\n建议补充：请补充你实际负责的动作、使用的方法、产出物和可验证结果；不要添加未经确认的数据或经历。`
    : "建议补充：请先填写一段真实经历，再生成改写建议。";

  return {
    originalText,
    rewrittenText,
    changes: ["保留原始事实", "提示补充动作、方法和可验证结果"],
    promptVersion,
    model: "mock",
    createdAt: new Date().toISOString(),
    confidence: 0.6,
    needsUserVerification: true,
    fallbackReason,
    riskNotes: ["AI 服务未配置或暂不可用，当前结果来自 mock fallback。", "改写内容仅供参考，需要用户确认真实性。"]
  };
}

function normalizeRewrite(value: unknown, originalText: string, model: string): AiRewriteResponse | null {
  const response = asRecord(value);
  if (!response) {
    return null;
  }

  const rewrittenText = asString(response.rewrittenText);
  if (!rewrittenText) {
    return null;
  }

  return {
    originalText,
    rewrittenText,
    changes: asStringArray(response.changes),
    promptVersion,
    model,
    createdAt: new Date().toISOString(),
    confidence: asConfidence(response.confidence),
    needsUserVerification: true,
    riskNotes: [...asStringArray(response.riskNotes), "改写内容仅供参考，需要用户确认真实性。"]
  };
}

export async function rewriteExperience(request: AiRewriteRequest): Promise<AiRewriteResponse> {
  const originalText = request.originalText.trim();
  if (!originalText || originalText.length > maxOriginalTextLength) {
    return fallbackRewrite(originalText, "invalid_input");
  }

  const targetJob = getJob(request.targetJob);
  const prompt = await buildPrompt("rewrite-experience.v1.md", {
    originalText,
    targetJobLabel: targetJob.label,
    targetJobKeywords: targetJob.keywords.join("、"),
    sectionType: request.sectionType ?? "other"
  });

  const aiResult = await requestAiJson<unknown>(prompt);
  if (!aiResult.ok) {
    return fallbackRewrite(originalText, aiResult.reason);
  }

  return normalizeRewrite(aiResult.data, originalText, aiResult.model) ?? fallbackRewrite(originalText, "invalid_json");
}

export const rewriteLimits = {
  maxOriginalTextLength
};
