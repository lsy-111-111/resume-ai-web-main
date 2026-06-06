"use client";

import { useEffect, useRef, useState } from "react";
import { DiagnosisScoreCard } from "@/components/diagnosis/DiagnosisScoreCard";
import { MarkdownDiagnosisReport } from "@/components/diagnosis/MarkdownDiagnosisReport";
import { TargetJobBar } from "@/components/diagnosis/TargetJobBar";
import { Button } from "@/components/ui/Button";
import { scoreBucket, textLengthBucket, trackEvent } from "@/lib/analytics/track";
import { readStartDraft } from "@/lib/draft/local-draft";
import type { DiagnosisScores } from "@/types/diagnosis";
import type { TargetJobId } from "@/types/start";

type DiagnosisStatus = "idle" | "loading" | "success" | "error";
type UploadStatus = "idle" | "parsing" | "parsed" | "error";

type ParsedUploadResponse = {
  text: string;
  kind: "pdf" | "docx" | "text";
  textLength: number;
};

type DiagnosisStreamMeta = {
  scores: DiagnosisScores;
  model: string;
};

type SseMessage = {
  event: string;
  data: unknown;
};

const minLength = 80;
const maxLength = 8000;
const acceptedFileTypes = ".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown";

const uploadKindLabels: Record<ParsedUploadResponse["kind"], string> = {
  pdf: "PDF 文件",
  docx: "Word 文件",
  text: "文本文件"
};

function isScores(value: unknown): value is DiagnosisScores {
  if (!value || typeof value !== "object") {
    return false;
  }

  const scores = value as Partial<DiagnosisScores>;
  return (
    typeof scores.overall === "number" &&
    typeof scores.completeness === "number" &&
    typeof scores.expression === "number" &&
    typeof scores.jobMatch === "number"
  );
}

function isStreamMeta(value: unknown): value is DiagnosisStreamMeta {
  if (!value || typeof value !== "object") {
    return false;
  }

  const meta = value as Partial<DiagnosisStreamMeta>;
  return typeof meta.model === "string" && isScores(meta.scores);
}

function parseSseBlock(block: string): SseMessage | null {
  const lines = block.split(/\r?\n/);
  let event = "message";
  const dataLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("event:")) {
      event = line.slice(6).trim();
    }

    if (line.startsWith("data:")) {
      dataLines.push(line.slice(5).trim());
    }
  }

  if (dataLines.length === 0) {
    return null;
  }

  try {
    return {
      event,
      data: JSON.parse(dataLines.join("\n")) as unknown
    };
  } catch {
    return null;
  }
}

export function PasteResumeForm() {
  const [targetJob, setTargetJob] = useState<TargetJobId>("product");
  const [resumeText, setResumeText] = useState("");
  const [status, setStatus] = useState<DiagnosisStatus>("idle");
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [error, setError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadKind, setUploadKind] = useState<ParsedUploadResponse["kind"] | null>(null);
  const [streamScores, setStreamScores] = useState<DiagnosisScores | null>(null);
  const [streamModel, setStreamModel] = useState("");
  const [streamText, setStreamText] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const startDraft = readStartDraft();
    if (startDraft?.targetJob) {
      setTargetJob(startDraft.targetJob);
    }
  }, []);

  async function parseUpload(file: File) {
    setUploadStatus("parsing");
    setUploadMessage("");
    setUploadKind(null);
    setResumeText("");
    setStreamScores(null);
    setStreamModel("");
    setStreamText("");
    setStatus("idle");
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/resume/parse", {
        method: "POST",
        body: formData
      });

      const payload = (await response.json()) as Partial<ParsedUploadResponse> & { message?: string };

      if (!response.ok || typeof payload.text !== "string" || typeof payload.textLength !== "number" || !payload.kind) {
        throw new Error(payload.message ?? "文件解析失败，请换一份简历文件后重试。");
      }

      setResumeText(payload.text);
      setUploadKind(payload.kind);
      setUploadStatus("parsed");
      setUploadMessage(`已识别 ${payload.textLength} 字，可继续生成诊断。`);
    } catch (uploadError) {
      setUploadStatus("error");
      setUploadMessage(uploadError instanceof Error ? uploadError.message : "文件解析失败，请稍后重试。");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function resetUpload() {
    setResumeText("");
    setUploadKind(null);
    setUploadStatus("idle");
    setUploadMessage("");
    setStatus("idle");
    setError("");
    setStreamScores(null);
    setStreamModel("");
    setStreamText("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function runDiagnosis() {
    const trimmedText = resumeText.trim();

    if (trimmedText.length < minLength) {
      setError("请先上传一份能识别出至少 80 个字的简历文件，方便诊断结构、经历和岗位匹配。");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");
    setStreamScores(null);
    setStreamModel("");
    setStreamText("");
    const startedAt = performance.now();
    trackEvent("resume_pasted", {
      textLengthBucket: textLengthBucket(trimmedText.length),
      targetJob
    });

    try {
      const response = await fetch("/api/ai/diagnose/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          resumeText: trimmedText,
          targetJob
        })
      });

      if (!response.ok) {
        throw new Error("AI_DIAGNOSIS_FAILED");
      }

      if (!response.body) {
        throw new Error("AI_DIAGNOSIS_STREAM_UNAVAILABLE");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let latestScores: DiagnosisScores | null = null;
      let completed = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }

        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split(/\n\n/);
        buffer = blocks.pop() ?? "";

        for (const block of blocks) {
          const message = parseSseBlock(block);
          if (!message) {
            continue;
          }

          if (message.event === "meta" && isStreamMeta(message.data)) {
            latestScores = message.data.scores;
            setStreamScores(message.data.scores);
            setStreamModel(message.data.model);
          }

          if (message.event === "delta" && message.data && typeof message.data === "object" && "text" in message.data) {
            const text = (message.data as { text?: unknown }).text;
            if (typeof text === "string") {
              setStreamText((current) => current + text);
            }
          }

          if (message.event === "error") {
            throw new Error("AI_DIAGNOSIS_STREAM_FAILED");
          }

          if (message.event === "done") {
            completed = true;
          }
        }
      }

      if (!completed || !latestScores) {
        throw new Error("AI_DIAGNOSIS_STREAM_INCOMPLETE");
      }

      setStatus("success");
      trackEvent("diagnosis_completed", {
        scoreBucket: scoreBucket(latestScores.overall),
        issueCount: 0,
        targetJob,
        duration: Math.round(performance.now() - startedAt)
      });
    } catch {
      setError("诊断暂时失败，请稍后重试。系统不会保存完整粘贴文本。");
      setStatus("error");
    }
  }

  return (
    <div>
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-brand-700">简历诊断</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl">上传旧简历，先看问题清单</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          支持 PDF、DOCX 和文本文件。系统只提取文字用于本次诊断，不保存原文件，也不会把完整简历正文写入日志或埋点。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        <section className="rounded-card border border-slate-200 bg-white p-5 shadow-soft">
          <div className="grid gap-5">
            <div>
              <h2 className="text-lg font-bold text-slate-950">目标岗位</h2>
              <div className="mt-3">
                <TargetJobBar onChange={setTargetJob} value={targetJob} />
              </div>
            </div>

            <div>
              <label className="grid cursor-pointer gap-2 text-sm font-semibold text-slate-700">
                <span>本地简历文件</span>
                <span className="flex min-h-24 flex-col justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-600 hover:border-brand-300 sm:flex-row sm:items-center sm:justify-between">
                  <span className="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white">
                    选择本地文件
                  </span>
                  <span className="font-medium text-slate-600">
                    {uploadStatus === "parsing" ? "正在解析文件" : uploadStatus === "parsed" ? "文件已选择并解析" : "尚未选择文件"}
                  </span>
                </span>
                <input
                  accept={acceptedFileTypes}
                  className="sr-only"
                  disabled={uploadStatus === "parsing" || status === "loading"}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      void parseUpload(file);
                    }
                  }}
                  ref={fileInputRef}
                  type="file"
                />
              </label>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                支持 PDF、DOCX、TXT、Markdown，单个文件不超过 6MB；解析后最多取前 {maxLength} 字用于诊断。
              </p>
            </div>

            {uploadStatus === "parsing" ? (
              <div className="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-700">
                <p className="font-semibold">正在解析文件</p>
                <p className="mt-1 leading-6">请稍候，解析完成后即可生成诊断。</p>
              </div>
            ) : null}

            {uploadStatus === "parsed" ? (
              <div className="rounded-2xl border border-mint-500 bg-mint-50 p-4 text-sm text-slate-700">
                <p className="font-semibold text-slate-950">{uploadKind ? uploadKindLabels[uploadKind] : "简历文件"}已解析</p>
                <p className="mt-1 leading-6">{uploadMessage}</p>
                <button className="mt-3 text-sm font-semibold text-brand-700 hover:text-brand-800" onClick={resetUpload} type="button">
                  重新选择文件
                </button>
              </div>
            ) : null}

            {uploadStatus === "error" ? (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">文件解析失败</p>
                <p className="mt-1 leading-6">{uploadMessage}</p>
              </div>
            ) : null}

            {status === "error" ? (
              <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-semibold">无法完成诊断</p>
                <p className="mt-1 leading-6">{error}</p>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button disabled={status === "loading" || uploadStatus !== "parsed"} onClick={runDiagnosis}>
                {status === "loading" ? "诊断中..." : "生成诊断"}
              </Button>
              {status === "error" ? (
                <Button onClick={runDiagnosis} variant="outline">
                  重试
                </Button>
              ) : null}
            </div>
          </div>
        </section>

        <div className="grid gap-5">
          {status === "idle" ? (
            <section className="rounded-card border border-dashed border-slate-300 bg-white p-6 text-center shadow-soft">
              <h2 className="text-lg font-bold text-slate-950">诊断结果会显示在这里</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">上传旧简历并选择目标岗位后，DeepSeek 会实时生成分数和诊断报告。</p>
            </section>
          ) : null}

          {status === "loading" && !streamScores ? (
            <section className="rounded-card border border-slate-200 bg-white p-6 shadow-soft">
              <div className="h-4 w-32 rounded-full bg-slate-100" />
              <div className="mt-4 h-8 w-24 rounded-full bg-slate-100" />
              <div className="mt-6 grid gap-3">
                <div className="h-20 rounded-2xl bg-slate-100" />
                <div className="h-20 rounded-2xl bg-slate-100" />
                <div className="h-20 rounded-2xl bg-slate-100" />
              </div>
            </section>
          ) : null}

          {status === "loading" || status === "success" ? (
            <>
              {streamScores ? <DiagnosisScoreCard model={streamModel} scores={streamScores} /> : null}
              <MarkdownDiagnosisReport isStreaming={status === "loading"} markdown={streamText} />
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
