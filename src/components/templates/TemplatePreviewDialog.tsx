"use client";

import type { ResumeTemplate } from "@/content/templates";
import { templatesPage } from "@/content/templates";
import { Button } from "@/components/ui/Button";
import { ResumePreview } from "@/components/resume/ResumePreview";
import type { Resume } from "@/types/resume";

type TemplatePreviewDialogProps = {
  resume: Resume;
  template: ResumeTemplate | null;
  onClose: () => void;
  onUse: (template: ResumeTemplate) => void;
};

export function TemplatePreviewDialog({ resume, template, onClose, onUse }: TemplatePreviewDialogProps) {
  if (!template) {
    return null;
  }

  const previewResume = { ...resume, templateId: template.id };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/55 px-4 py-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="template-preview-title">
      <div className="mx-auto flex max-h-full max-w-5xl flex-col overflow-hidden rounded-card bg-white shadow-soft">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">{templatesPage.previewLabel}</p>
            <h2 className="text-xl font-bold text-slate-950" id="template-preview-title">
              {template.name}
            </h2>
          </div>
          <div className="flex gap-3">
            <Button onClick={onClose} variant="outline">
              {templatesPage.closeLabel}
            </Button>
            <Button onClick={() => onUse(template)}>{templatesPage.useLabel}</Button>
          </div>
        </div>

        <div className="overflow-y-auto bg-slate-100 p-4 md:p-6">
          <div className="mx-auto max-w-[760px]">
            <ResumePreview resume={previewResume} />
          </div>
        </div>
      </div>
    </div>
  );
}
