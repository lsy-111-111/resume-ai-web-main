"use client";

import { startContent } from "@/content/start";
import { cn } from "@/lib/utils";
import type { ResumeEntryType } from "@/types/start";

type ResumeEntryChoiceProps = {
  value: ResumeEntryType | null;
  onChange: (value: ResumeEntryType) => void;
};

export function ResumeEntryChoice({ value, onChange }: ResumeEntryChoiceProps) {
  return (
    <div className="grid gap-3">
      {startContent.entryChoices.map((choice) => {
        const selected = value === choice.id;

        return (
          <button
            aria-pressed={selected}
            className={cn(
              "rounded-card border bg-white p-4 text-left transition hover:border-brand-300 hover:shadow-soft",
              selected ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"
            )}
            key={choice.id}
            onClick={() => onChange(choice.id)}
            type="button"
          >
            <span className="text-base font-semibold text-slate-950">{choice.shortLabel}</span>
            <span className="mt-2 block text-sm leading-6 text-slate-600">{choice.description}</span>
          </button>
        );
      })}
    </div>
  );
}
