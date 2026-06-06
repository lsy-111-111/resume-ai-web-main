"use client";

import { cn } from "@/lib/utils";

export type BuilderStepId = "basic" | "education" | "experience" | "skills";

export const builderSteps: Array<{ id: BuilderStepId; label: string; title: string }> = [
  { id: "basic", label: "基础", title: "基础信息" },
  { id: "education", label: "教育", title: "教育经历" },
  { id: "experience", label: "经历", title: "项目 / 实习 / 校园经历" },
  { id: "skills", label: "技能", title: "技能证书" }
];

type ResumeFormStepperProps = {
  activeStep: BuilderStepId;
  onStepChange: (step: BuilderStepId) => void;
};

export function ResumeFormStepper({ activeStep, onStepChange }: ResumeFormStepperProps) {
  return (
    <nav className="grid grid-cols-4 gap-2" aria-label="简历编辑步骤">
      {builderSteps.map((step, index) => {
        const selected = activeStep === step.id;

        return (
          <button
            className={cn(
              "min-h-14 rounded-2xl border px-2 text-center text-xs font-semibold transition md:text-sm",
              selected ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 bg-white text-slate-600 hover:border-brand-200"
            )}
            key={step.id}
            onClick={() => onStepChange(step.id)}
            type="button"
          >
            <span className="block text-[11px] text-slate-400">0{index + 1}</span>
            {step.label}
          </button>
        );
      })}
    </nav>
  );
}
