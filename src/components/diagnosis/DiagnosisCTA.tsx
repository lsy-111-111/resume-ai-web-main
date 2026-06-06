"use client";

import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

type DiagnosisCTAProps = {
  onApply: () => void;
};

export function DiagnosisCTA({ onApply }: DiagnosisCTAProps) {
  return (
    <section className="rounded-card border border-brand-100 bg-brand-50 p-5">
      <h2 className="text-lg font-bold text-slate-950">下一步进入编辑器</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">诊断结果会写入当前本地草稿的 `diagnosisSummary`，不会保存完整粘贴文本。</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button onClick={onApply}>一键优化并进入编辑器</Button>
        <Button onClick={onApply} variant="outline">
          {site.secondaryCTA}
        </Button>
      </div>
    </section>
  );
}
