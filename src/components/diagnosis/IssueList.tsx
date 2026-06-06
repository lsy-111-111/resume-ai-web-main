"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { DiagnosisIssue, DiagnosisPriority } from "@/types/diagnosis";

const priorityLabels: Record<DiagnosisPriority, string> = {
  high: "高优先级",
  medium: "中优先级",
  low: "低优先级"
};

const priorityClass: Record<DiagnosisPriority, string> = {
  high: "bg-red-50 text-red-700",
  medium: "bg-amber-50 text-amber-700",
  low: "bg-slate-100 text-slate-600"
};

export function IssueList({ issues }: { issues: DiagnosisIssue[] }) {
  const [showAll, setShowAll] = useState(false);
  const visibleIssues = showAll ? issues : issues.slice(0, 3);

  return (
    <section className="rounded-card border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">关键问题</h2>
          <p className="mt-1 text-sm text-slate-500">移动端优先展示前三个最影响投递判断的问题。</p>
        </div>
        {issues.length > 3 ? (
          <Button onClick={() => setShowAll((current) => !current)} variant="outline">
            {showAll ? "收起" : "展开全部"}
          </Button>
        ) : null}
      </div>
      <div className="mt-4 grid gap-3">
        {visibleIssues.map((issue) => (
          <article className="rounded-2xl border border-slate-100 bg-slate-50 p-4" key={issue.id}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", priorityClass[issue.priority])}>{priorityLabels[issue.priority]}</span>
              <span className="text-xs font-semibold text-slate-500">{issue.section}</span>
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-950">{issue.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{issue.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
