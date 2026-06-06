import { NextResponse } from "next/server";
import { jobCategories } from "@/content/jobs";
import { rewriteExperience, rewriteLimits } from "@/lib/ai/rewrite";
import type { AiRewriteRequest } from "@/types/ai";
import type { TargetJobId } from "@/types/start";

export const runtime = "nodejs";

function isTargetJobId(value: unknown): value is TargetJobId {
  return typeof value === "string" && jobCategories.some((job) => job.id === value);
}

function isRewriteRequest(value: unknown): value is AiRewriteRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const body = value as Partial<AiRewriteRequest>;
  return typeof body.originalText === "string" && isTargetJobId(body.targetJob);
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!isRewriteRequest(body) || body.originalText.length > rewriteLimits.maxOriginalTextLength) {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  const response = await rewriteExperience(body);
  return NextResponse.json(response);
}
