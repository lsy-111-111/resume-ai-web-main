import type { AnalyticsEventName, AnalyticsPayload, AnalyticsPayloadValue } from "@/types/analytics";

export const analyticsEvents: Record<AnalyticsEventName, AnalyticsEventName> = {
  page_view_home: "page_view_home",
  cta_click: "cta_click",
  start_completed: "start_completed",
  resume_pasted: "resume_pasted",
  diagnosis_completed: "diagnosis_completed",
  builder_started: "builder_started",
  ai_rewrite_used: "ai_rewrite_used",
  template_selected: "template_selected",
  pdf_export_completed: "pdf_export_completed",
  version_created: "version_created",
  competition_detail_open: "competition_detail_open",
  competition_source_click: "competition_source_click"
};

const eventNames = new Set<AnalyticsEventName>(Object.values(analyticsEvents));
const basePayloadKeys = ["source", "device", "path"] as const;

const payloadKeysByEvent: Record<AnalyticsEventName, readonly string[]> = {
  page_view_home: [...basePayloadKeys],
  cta_click: [...basePayloadKeys, "ctaName", "position"],
  start_completed: [...basePayloadKeys, "entryType", "userStage", "targetJob"],
  resume_pasted: [...basePayloadKeys, "textLengthBucket", "targetJob"],
  diagnosis_completed: [...basePayloadKeys, "scoreBucket", "issueCount", "targetJob", "duration"],
  builder_started: [...basePayloadKeys, "entryType"],
  ai_rewrite_used: [...basePayloadKeys, "sectionType", "targetJob", "success"],
  template_selected: [...basePayloadKeys, "templateId"],
  pdf_export_completed: [...basePayloadKeys, "templateId", "duration", "pageCount"],
  version_created: [...basePayloadKeys, "targetJob", "sourceVersion"],
  competition_detail_open: [...basePayloadKeys, "competitionId"],
  competition_source_click: [...basePayloadKeys, "competitionId"]
};

const forbiddenPayloadKeys = new Set([
  "resumetext",
  "rawresume",
  "fullresume",
  "fullcontact",
  "phone",
  "email",
  "errorstack",
  "stack",
  "content",
  "description",
  "originaltext",
  "suggestedtext"
]);

export function isAnalyticsEventName(value: unknown): value is AnalyticsEventName {
  return typeof value === "string" && eventNames.has(value as AnalyticsEventName);
}

function cleanValue(value: unknown): AnalyticsPayloadValue | undefined {
  if (value === null) {
    return null;
  }

  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value === "string") {
    return value.slice(0, 160);
  }

  return undefined;
}

export function hasForbiddenAnalyticsKeys(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  return Object.keys(payload).some((key) => forbiddenPayloadKeys.has(key.toLowerCase()));
}

export function sanitizeAnalyticsPayload(eventName: AnalyticsEventName, payload: unknown): AnalyticsPayload | null {
  if (hasForbiddenAnalyticsKeys(payload)) {
    return null;
  }

  if (!payload || typeof payload !== "object") {
    return {};
  }

  const allowedKeys = new Set(payloadKeysByEvent[eventName]);
  const sanitized: AnalyticsPayload = {};

  for (const [key, value] of Object.entries(payload)) {
    if (!allowedKeys.has(key)) {
      continue;
    }

    const clean = cleanValue(value);
    if (clean !== undefined) {
      sanitized[key as keyof AnalyticsPayload] = clean;
    }
  }

  return sanitized;
}
