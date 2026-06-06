"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { resumeTemplates, templatesPage, type ResumeTemplate } from "@/content/templates";
import { trackEvent } from "@/lib/analytics/track";
import { createEmptyResume } from "@/lib/resume/create-empty-resume";
import { readResumeDraft, saveResumeDraft } from "@/lib/resume/resume-draft";
import type { Resume } from "@/types/resume";
import { TemplateCard } from "./TemplateCard";
import { TemplateFilter, type TemplateFilterId } from "./TemplateFilter";
import { TemplatePreviewDialog } from "./TemplatePreviewDialog";

export function TemplateChooser() {
  const router = useRouter();
  const [resume, setResume] = useState<Resume | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const [activeFilter, setActiveFilter] = useState<TemplateFilterId>("all");
  const [previewTemplate, setPreviewTemplate] = useState<ResumeTemplate | null>(null);

  useEffect(() => {
    const storedResume = readResumeDraft();
    setResume(storedResume ?? createEmptyResume());
    setHasDraft(Boolean(storedResume));
    setLoaded(true);
  }, []);

  const visibleTemplates = useMemo(() => {
    if (activeFilter === "all") {
      return resumeTemplates;
    }

    return resumeTemplates.filter((template) => template.category === activeFilter);
  }, [activeFilter]);

  function useTemplate(template: ResumeTemplate) {
    const baseResume = resume ?? createEmptyResume();
    const nextResume: Resume = {
      ...baseResume,
      templateId: template.id,
      updatedAt: new Date().toISOString()
    };

    saveResumeDraft(nextResume);
    setResume(nextResume);
    setHasDraft(true);
    setPreviewTemplate(null);
    trackEvent("template_selected", {
      templateId: template.id
    });
    router.push("/export");
  }

  if (!loaded) {
    return (
      <div className="rounded-card border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-soft">
        {templatesPage.loadingText}
      </div>
    );
  }

  if (!resume) {
    return null;
  }

  return (
    <div className="grid gap-6">
      {!hasDraft ? (
        <div className="rounded-card border border-slate-200 bg-white p-5 shadow-soft">
          <h2 className="text-xl font-bold text-slate-950">{templatesPage.emptyTitle}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{templatesPage.emptyDescription}</p>
          <ButtonLink className="mt-5" href="/builder">
            {templatesPage.emptyCTA}
          </ButtonLink>
        </div>
      ) : null}

      <TemplateFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleTemplates.map((template) => (
          <TemplateCard
            isSelected={resume.templateId === template.id}
            key={template.id}
            onPreview={setPreviewTemplate}
            onUse={useTemplate}
            template={template}
          />
        ))}
      </div>

      <TemplatePreviewDialog onClose={() => setPreviewTemplate(null)} onUse={useTemplate} resume={resume} template={previewTemplate} />
    </div>
  );
}
