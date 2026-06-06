import { NextResponse } from "next/server";
import { jobCategories } from "@/content/jobs";
import { AiInputError, diagnoseLimits, diagnoseResume } from "@/lib/ai/diagnose";
import type { AiDiagnoseRequest } from "@/types/ai";
import type { TargetJobId } from "@/types/start";

export const runtime = "nodejs";

function isTargetJobId(value: unknown): value is TargetJobId {
  return typeof value === "string" && jobCategories.some((job) => job.id === value);
}

function isDiagnoseRequest(value: unknown): value is AiDiagnoseRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const body = value as Partial<AiDiagnoseRequest>;
  return typeof body.resumeText === "string" && isTargetJobId(body.targetJob);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!isDiagnoseRequest(body)) {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  const resumeTextLength = body.resumeText.trim().length;
  if (resumeTextLength < diagnoseLimits.minResumeTextLength || resumeTextLength > diagnoseLimits.maxResumeTextLength) {
    return NextResponse.json({ error: "INVALID_RESUME_TEXT_LENGTH" }, { status: 400 });
  }

  try {
    const report = await diagnoseResume(body);
    return NextResponse.json(report);
  } catch (error) {
    if (error instanceof AiInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "AI_DIAGNOSIS_FAILED" }, { status: 500 });
  }
}
