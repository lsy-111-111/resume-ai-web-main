"use client";

import { jobCategories } from "@/content/jobs";
import { cn } from "@/lib/utils";
import type { TargetJobId } from "@/types/start";

type TargetJobBarProps = {
  value: TargetJobId;
  onChange: (value: TargetJobId) => void;
};

export function TargetJobBar({ value, onChange }: TargetJobBarProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2" aria-label="选择目标岗位">
      {jobCategories.map((job) => (
        <button
          className={cn(
            "min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
            value === job.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-300"
          )}
          key={job.id}
          onClick={() => onChange(job.id)}
          type="button"
        >
          {job.label}
        </button>
      ))}
    </div>
  );
}
