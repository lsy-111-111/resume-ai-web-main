import { NextResponse } from "next/server";
import { resumeTemplates, type ResumeTemplateId } from "@/content/templates";
import { renderResumePdf } from "@/lib/pdf/render-pdf";
import type { Resume } from "@/types/resume";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isTemplateId(value: unknown): value is ResumeTemplateId {
  return typeof value === "string" && resumeTemplates.some((template) => template.id === value);
}

function isResumeLike(value: unknown): value is Resume {
  if (!isObject(value)) {
    return false;
  }

  return (
    isObject(value.basicInfo) &&
    isObject(value.target) &&
    Array.isArray(value.education) &&
    Array.isArray(value.internships) &&
    Array.isArray(value.projects) &&
    Array.isArray(value.campusExperiences) &&
    Array.isArray(value.skills) &&
    Array.isArray(value.certificates) &&
    isTemplateId(value.templateId) &&
    isObject(value.diagnosisSummary) &&
    typeof value.updatedAt === "string"
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!isObject(payload) || !isResumeLike(payload.resume)) {
    return NextResponse.json({ error: "INVALID_RESUME" }, { status: 400 });
  }

  const templateId = isTemplateId(payload.templateId) ? payload.templateId : payload.resume.templateId;

  try {
    const pdf = await renderResumePdf(payload.resume, templateId);

    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Disposition": 'attachment; filename="resume.pdf"',
        "Content-Type": "application/pdf",
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return NextResponse.json({ error: "PDF_EXPORT_FAILED" }, { status: 500 });
  }
}
