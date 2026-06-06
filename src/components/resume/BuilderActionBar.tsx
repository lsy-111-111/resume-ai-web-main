"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { BuilderStepId } from "@/components/resume/ResumeFormStepper";

type BuilderActionBarProps = {
  activeStep: BuilderStepId;
  isLastStep: boolean;
  onBack: () => void;
  onNext: () => void;
  onPreview: () => void;
};

export function BuilderActionBar({ activeStep, isLastStep, onBack, onNext, onPreview }: BuilderActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-5 py-3 shadow-soft backdrop-blur lg:static lg:mt-6 lg:rounded-card lg:border lg:p-4">
      <div className="mx-auto flex max-w-5xl gap-3">
        <Button className="hidden lg:inline-flex" disabled={activeStep === "basic"} onClick={onBack} variant="outline">
          上一步
        </Button>
        <Button className="flex-1 lg:hidden" onClick={onPreview} variant="outline">
          预览
        </Button>
        {isLastStep ? (
          <ButtonLink className="flex-[2]" href="/templates">
            下一步：选择模板
          </ButtonLink>
        ) : (
          <Button className="flex-[2]" onClick={onNext}>
            下一步
          </Button>
        )}
        <ButtonLink className="hidden lg:inline-flex" href="/templates" variant="outline">
          {site.exportCTA}
        </ButtonLink>
      </div>
    </div>
  );
}
