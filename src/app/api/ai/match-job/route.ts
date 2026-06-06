import { NextResponse } from "next/server";
import { jobCategories } from "@/content/jobs";
import { matchJob } from "@/lib/ai/match-job";
import type { AiMatchJobRequest } from "@/types/ai";
import type { TargetJobId } from "@/types/start";

export const runtime = "nodejs";

function isTargetJobId(value: unknown): value is TargetJobId {
  return typeof value === "string" && jobCategories.some((job) => job.id === value);
}

function isMatchJobRequest(value: unknown): value is AiMatchJobRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const body = value as Partial<AiMatchJobRequest>;
  return Boolean(body.resume) && typeof body.resume === "object" && isTargetJobId(body.targetJob);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!isMatchJobRequest(body)) {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  const response = await matchJob(body);
  return NextResponse.json(response);
}
