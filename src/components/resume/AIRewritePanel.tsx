"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { trackEvent } from "@/lib/analytics/track";
import type { AiRewriteResponse } from "@/types/ai";
import type { ResumeSectionType } from "@/types/resume";
import type { TargetJobId } from "@/types/start";

type AIRewritePanelProps = {
  originalText: string;
  suggestedText: string;
  targetJob?: TargetJobId;
  sectionType?: ResumeSectionType | "other";
  onAccept?: (text: string) => void;
};

export function AIRewritePanel({ originalText, suggestedText, targetJob = "product", sectionType = "other", onAccept }: AIRewritePanelProps) {
  const [draft, setDraft] = useState(suggestedText);
  const [status, setStatus] = useState<"idle" | "loading" | "accepted" | "kept" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(suggestedText);
  }, [suggestedText]);

  async function regenerateRewrite() {
    if (!originalText.trim()) {
      setError("请先填写一段真实经历，再生成改写建议。");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/ai/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          originalText,
          targetJob,
          sectionType
        })
      });

      if (!response.ok) {
        throw new Error("AI_REWRITE_FAILED");
      }

      const result = (await response.json()) as AiRewriteResponse;
      setDraft(result.rewrittenText);
      setStatus("idle");
      trackEvent("ai_rewrite_used", {
        sectionType,
        targetJob,
        success: true
      });
    } catch {
      setError("改写暂时失败，请稍后重试。");
      setStatus("error");
      trackEvent("ai_rewrite_used", {
        sectionType,
        targetJob,
        success: false
      });
    }
  }

  return (
    <section className="rounded-card border border-mint-100 bg-white p-5 shadow-soft">
      <div>
        <p className="text-sm font-semibold text-mint-700">AI 改写</p>
        <h2 className="mt-2 text-lg font-bold text-slate-950">逐段确认，不自动覆盖</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">改写仅供参考。请确认经历、数据、项目和证书真实后再接受。</p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold text-slate-500">原文</p>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">{originalText || "暂无原文"}</p>
        </div>
        <label className="grid gap-2 text-xs font-semibold text-slate-500">
          改写后，可手动编辑
          <Textarea onChange={(event) => setDraft(event.target.value)} value={draft} />
        </label>
      </div>

      {status === "error" ? (
        <div className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">无法重新生成</p>
          <p className="mt-1">{error}</p>
          <Button className="mt-3" onClick={regenerateRewrite} variant="outline">
            重试
          </Button>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          onClick={() => {
            onAccept?.(draft);
            setStatus("accepted");
            setError("");
            trackEvent("ai_rewrite_used", {
              sectionType,
              targetJob,
              success: true
            });
          }}
        >
          接受改写
        </Button>
        <Button disabled={status === "loading"} onClick={regenerateRewrite} variant="outline">
          {status === "loading" ? "生成中..." : "重新生成"}
        </Button>
        <Button
          onClick={() => {
            setDraft(originalText);
            setStatus("kept");
            setError("");
          }}
          variant="ghost"
        >
          保留原文
        </Button>
      </div>
      {status === "accepted" ? <p className="mt-3 text-sm font-semibold text-mint-700">已接受，但仍可继续手动编辑。</p> : null}
      {status === "kept" ? <p className="mt-3 text-sm font-semibold text-mint-700">已切回原文。</p> : null}
    </section>
  );
}
