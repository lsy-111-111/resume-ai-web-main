"use client";

import { userStages } from "@/content/jobs";
import { cn } from "@/lib/utils";
import type { UserStageId } from "@/types/start";

type UserStageSelectorProps = {
  value: UserStageId | null;
  onChange: (value: UserStageId) => void;
};

export function UserStageSelector({ value, onChange }: UserStageSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {userStages.map((stage) => {
        const selected = value === stage.id;

        return (
          <button
            aria-pressed={selected}
            className={cn(
              "rounded-card border bg-white p-4 text-left transition hover:border-brand-300",
              selected ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"
            )}
            key={stage.id}
            onClick={() => onChange(stage.id)}
            type="button"
          >
            <span className="text-base font-semibold text-slate-950">{stage.label}</span>
            <span className="mt-2 block text-sm leading-6 text-slate-600">{stage.description}</span>
          </button>
        );
      })}
    </div>
  );
}
