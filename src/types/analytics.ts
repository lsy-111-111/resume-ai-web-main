export type AnalyticsEventName =
  | "page_view_home"
  | "cta_click"
  | "start_completed"
  | "resume_pasted"
  | "diagnosis_completed"
  | "builder_started"
  | "ai_rewrite_used"
  | "template_selected"
  | "pdf_export_completed"
  | "version_created"
  | "competition_detail_open"
  | "competition_source_click";

export type AnalyticsPayloadValue = string | number | boolean | null;

export type AnalyticsPayload = Partial<
  Record<
    | "source"
    | "device"
    | "path"
    | "ctaName"
    | "position"
    | "entryType"
    | "userStage"
    | "targetJob"
    | "textLengthBucket"
    | "scoreBucket"
    | "issueCount"
    | "duration"
    | "sectionType"
    | "success"
    | "templateId"
    | "pageCount"
    | "method"
    | "trigger"
    | "sourceVersion"
    | "competitionId",
    AnalyticsPayloadValue
  >
>;
