"use client";

import type { ResumeTemplate } from "@/content/templates";
import { templatesPage } from "@/content/templates";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { TemplateMiniPreview } from "./TemplateMiniPreview";

type TemplateCardProps = {
  template: ResumeTemplate;
  isSelected: boolean;
  onPreview: (template: ResumeTemplate) => void;
  onUse: (template: ResumeTemplate) => void;
};

export function TemplateCard({ template, isSelected, onPreview, onUse }: TemplateCardProps) {
  return (
    <Card className={cn("grid gap-4 p-4", isSelected ? "border-brand-400 ring-2 ring-brand-100" : "")}>
      <TemplateMiniPreview template={template} />

      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-950">{template.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{template.scenario}</p>
          </div>
          {isSelected ? <Badge>{templatesPage.appliedLabel}</Badge> : null}
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">{template.description}</p>
        <p className="mt-2 text-xs leading-5 text-slate-500">{template.layoutNote}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {template.tags.map((tag) => (
            <Badge className="bg-slate-100 text-slate-700" key={tag}>
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button onClick={() => onPreview(template)} variant="outline">
          {templatesPage.previewLabel}
        </Button>
        <Button onClick={() => onUse(template)}>{templatesPage.useLabel}</Button>
      </div>
    </Card>
  );
}
