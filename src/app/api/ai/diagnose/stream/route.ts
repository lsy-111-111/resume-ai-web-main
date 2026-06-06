import { NextResponse } from "next/server";
import { jobCategories } from "@/content/jobs";
import { getConfiguredAiModel, getConfiguredAiProvider, requestAiTextStream } from "@/lib/ai/ai-client";
import { diagnoseLimits } from "@/lib/ai/diagnose";
import type { AiDiagnoseRequest } from "@/types/ai";
import type { DiagnosisScores } from "@/types/diagnosis";
import type { TargetJobId } from "@/types/start";

export const runtime = "nodejs";

const promptVersion = "diagnose-stream.v1";
const metaPrefix = "DIAGNOSIS_META:";
const markdownPrefix = "DIAGNOSIS_MARKDOWN:";

type JsonRecord = Record<string, unknown>;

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

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

function asScore(value: unknown, fallback: number) {
  const score = typeof value === "number" ? value : Number(value);
  return Number.isFinite(score) ? Math.max(0, Math.min(100, Math.round(score))) : fallback;
}

function normalizeScores(value: unknown): DiagnosisScores | null {
  const scores = asRecord(value);
  if (!scores) {
    return null;
  }

  return {
    overall: asScore(scores.overall, 72),
    completeness: asScore(scores.completeness, 72),
    expression: asScore(scores.expression, 72),
    jobMatch: asScore(scores.jobMatch, 72)
  };
}

function getDeltaContent(value: unknown) {
  const payload = asRecord(value);
  const choices = Array.isArray(payload?.choices) ? payload.choices : [];
  const firstChoice = asRecord(choices[0]);
  const delta = asRecord(firstChoice?.delta);
  const message = asRecord(firstChoice?.message);

  if (typeof delta?.content === "string") {
    return delta.content;
  }

  if (typeof message?.content === "string") {
    return message.content;
  }

  return "";
}

function buildPrompt(request: AiDiagnoseRequest) {
  const targetJob = jobCategories.find((job) => job.id === request.targetJob) ?? jobCategories[0];

  return `
你是面向中国大学生、应届生和实习生的简历诊断助手。

请诊断下面的旧简历文本，并以中文输出一份类似 DeepSeek 对话结果的 Markdown 长文诊断。

目标岗位：${targetJob.label}
岗位关键词：${targetJob.keywords.join("、")}
旧简历文本：
${request.resumeText.trim()}

输出格式必须严格遵守：
1. 第一行只输出：
${metaPrefix} {"scores":{"overall":整数,"completeness":整数,"expression":整数,"jobMatch":整数}}
2. 第二行只输出：
${markdownPrefix}
3. 从第三行开始输出 Markdown 正文。

Markdown 正文要求：
- 开头先用一小段话给整体评价。
- 之后至少包含「一、优势诊断」「二、问题诊断（重点）」「三、具体修改建议」三个部分。
- 使用加粗、编号列表和要点列表，风格接近简历顾问的实时诊断。
- 只基于用户提供的信息判断，不要编造公司、项目、奖项、数据、学校或证书。
- 如果信息不足，直接说明需要用户补充，不要自行补全。
`.trim();
}

function createSseEncoder() {
  const encoder = new TextEncoder();

  return function encode(event: string, data: unknown) {
    return encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };
}

async function writeMockStream(writer: WritableStreamDefaultWriter<Uint8Array>, request: AiDiagnoseRequest) {
  const encode = createSseEncoder();
  const model = "mock";
  const scores: DiagnosisScores = {
    overall: 77,
    completeness: 84,
    expression: 75,
    jobMatch: 72
  };
  const chunks = [
    "好的，这份简历整体来看内容比较扎实，尤其是项目和校园经历有一定亮点。下面我从优势诊断、问题诊断和具体修改建议三个角度来分析。\n\n",
    "## 一、优势诊断\n\n",
    "1. **经历方向明确**：简历已经围绕目标岗位呈现了项目、协作和执行经历。\n",
    "2. **可迁移能力可见**：能看到需求梳理、流程推进、数据整理和复盘意识。\n\n",
    "## 二、问题诊断（重点）\n\n",
    "1. **结果表达还不够突出**：部分经历更像任务清单，缺少交付物、影响范围和复盘结论。\n",
    "2. **岗位关键词不够集中**：与目标岗位相关的方法、工具和能力可以前置展示。\n\n",
    "## 三、具体修改建议\n\n",
    "- 把每段经历改成「背景-行动-结果」结构。\n",
    "- 优先补充真实存在的交付物、协作对象、周期和反馈。\n",
    "- 不要新增未经验证的数据；如果没有量化结果，可以写清流程改善或产出物。"
  ];

  await writer.write(encode("meta", { model, scores, promptVersion, targetJob: request.targetJob, createdAt: new Date().toISOString() }));
  for (const chunk of chunks) {
    await writer.write(encode("delta", { text: chunk }));
  }
  await writer.write(encode("done", {}));
  await writer.close();
}

async function pipeDeepSeekStream(writer: WritableStreamDefaultWriter<Uint8Array>, request: AiDiagnoseRequest) {
  const encode = createSseEncoder();
  const aiResult = await requestAiTextStream(buildPrompt(request), "Return the requested resume diagnosis format exactly. Do not invent facts.");

  if (!aiResult.ok) {
    await writer.write(encode("error", { reason: aiResult.reason, model: aiResult.model }));
    await writer.close();
    return;
  }

  const upstreamReader = aiResult.stream.getReader();
  const decoder = new TextDecoder();
  let upstreamBuffer = "";
  let modelBuffer = "";
  let metaSent = false;
  let markdownStarted = false;

  async function processModelText(text: string) {
    modelBuffer += text;
    modelBuffer = modelBuffer.replace(/^\s+/, "");

    if (!metaSent) {
      const lineEndIndex = modelBuffer.indexOf("\n");
      if (lineEndIndex === -1) {
        return;
      }

      const firstLine = modelBuffer.slice(0, lineEndIndex).trim();
      modelBuffer = modelBuffer.slice(lineEndIndex + 1);
      if (!firstLine.startsWith(metaPrefix)) {
        throw new Error("INVALID_STREAM_META");
      }

      const parsed = JSON.parse(firstLine.slice(metaPrefix.length).trim()) as unknown;
      const scores = normalizeScores(asRecord(parsed)?.scores);
      if (!scores) {
        throw new Error("INVALID_STREAM_SCORES");
      }

      metaSent = true;
      await writer.write(
        encode("meta", {
          model: aiResult.model,
          scores,
          promptVersion,
          targetJob: request.targetJob,
          createdAt: new Date().toISOString()
        })
      );
    }

    if (metaSent && !markdownStarted) {
      const markerIndex = modelBuffer.indexOf(markdownPrefix);
      if (markerIndex === -1) {
        return;
      }

      modelBuffer = modelBuffer.slice(markerIndex + markdownPrefix.length).replace(/^\s+/, "");
      markdownStarted = true;
    }

    if (markdownStarted && modelBuffer) {
      await writer.write(encode("delta", { text: modelBuffer }));
      modelBuffer = "";
    }
  }

  try {
    while (true) {
      const { done, value } = await upstreamReader.read();
      if (done) {
        break;
      }

      upstreamBuffer += decoder.decode(value, { stream: true });
      const lines = upstreamBuffer.split(/\r?\n/);
      upstreamBuffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.startsWith("data:")) {
          continue;
        }

        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") {
          continue;
        }

        const content = getDeltaContent(JSON.parse(data) as unknown);
        if (content) {
          await processModelText(content);
        }
      }
    }

    if (!metaSent) {
      throw new Error("STREAM_ENDED_WITHOUT_META");
    }

    await writer.write(encode("done", {}));
  } catch (error) {
    await writer.write(encode("error", { reason: error instanceof Error ? error.message : "STREAM_ERROR", model: aiResult.model }));
  } finally {
    await writer.close();
  }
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

  const stream = new TransformStream<Uint8Array, Uint8Array>();
  const writer = stream.writable.getWriter();
  const provider = getConfiguredAiProvider().toLowerCase();

  if (provider === "mock") {
    void writeMockStream(writer, body);
  } else {
    void pipeDeepSeekStream(writer, body);
  }

  return new Response(stream.readable, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-AI-Model": getConfiguredAiModel()
    }
  });
}
