"use client";

import { jobCategories } from "@/content/jobs";
import { cn } from "@/lib/utils";
import type { TargetJobId } from "@/types/start";

type JobSelectorProps = {
  value: TargetJobId | null;
  onChange: (value: TargetJobId) => void;
};

export function JobSelector({ value, onChange }: JobSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {jobCategories.map((job) => {
        const selected = value === job.id;

        return (
          <button
            aria-pressed={selected}
            className={cn(
              "rounded-card border bg-white p-4 text-left transition hover:border-brand-300",
              selected ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"
            )}
            key={job.id}
            onClick={() => onChange(job.id)}
            type="button"
          >
            <span className="text-base font-semibold text-slate-950">{job.label}</span>
            <span className="mt-2 block text-sm leading-6 text-slate-600">{job.description}</span>
            <span className="mt-3 flex flex-wrap gap-2">
              {job.keywords.map((keyword) => (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600" key={keyword}>
                  {keyword}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
