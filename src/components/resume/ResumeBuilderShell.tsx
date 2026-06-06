"use client";

import { useEffect, useMemo, useState } from "react";
import { AutosaveStatus, type AutosaveState } from "@/components/resume/AutosaveStatus";
import { BasicInfoForm } from "@/components/resume/BasicInfoForm";
import { BuilderActionBar } from "@/components/resume/BuilderActionBar";
import { EducationForm } from "@/components/resume/EducationForm";
import { ExperienceEditor } from "@/components/resume/ExperienceEditor";
import { PreviewDrawer } from "@/components/resume/PreviewDrawer";
import { ResumeFormStepper, builderSteps, type BuilderStepId } from "@/components/resume/ResumeFormStepper";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { SkillsForm } from "@/components/resume/SkillsForm";
import { trackEvent } from "@/lib/analytics/track";
import { readStartDraft } from "@/lib/draft/local-draft";
import { createEmptyResume } from "@/lib/resume/create-empty-resume";
import { readResumeDraft, saveResumeDraft } from "@/lib/resume/resume-draft";
import type { Resume } from "@/types/resume";

function nextStep(current: BuilderStepId) {
  const index = builderSteps.findIndex((step) => step.id === current);
  return builderSteps[Math.min(builderSteps.length - 1, index + 1)].id;
}

function previousStep(current: BuilderStepId) {
  const index = builderSteps.findIndex((step) => step.id === current);
  return builderSteps[Math.max(0, index - 1)].id;
}

export function ResumeBuilderShell() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [activeStep, setActiveStep] = useState<BuilderStepId>("basic");
  const [autosaveState, setAutosaveState] = useState<AutosaveState>("loading");
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const startDraft = readStartDraft();
    const storedResume = readResumeDraft();
    const initialResume = storedResume ?? createEmptyResume(startDraft);
    setResume(initialResume);
    setAutosaveState(storedResume ? "saved" : saveResumeDraft(initialResume) ? "saved" : "error");
    trackEvent("builder_started", {
      entryType: startDraft?.entryType ?? "direct"
    });
  }, []);

  const isLastStep = activeStep === builderSteps[builderSteps.length - 1].id;

  const activeTitle = useMemo(() => builderSteps.find((step) => step.id === activeStep)?.title ?? "编辑简历", [activeStep]);

  function updateResume(updater: (current: Resume) => Resume) {
    setResume((current) => {
      if (!current) {
        return current;
      }

      setAutosaveState("saving");
      const next = {
        ...updater(current),
        updatedAt: new Date().toISOString()
      };

      setAutosaveState(saveResumeDraft(next) ? "saved" : "error");
      return next;
    });
  }

  if (!resume) {
    return (
      <div className="rounded-card border border-slate-200 bg-white p-6 shadow-soft">
        <AutosaveStatus status={autosaveState} />
        <p className="mt-4 text-sm text-slate-500">正在加载你的本地简历草稿。</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand-700">简历编辑器</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl">{activeTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">所有页面都会复用这一份简历数据。每个模块都可以跳过，先完成一版草稿更重要。</p>
        </div>
        <AutosaveStatus status={autosaveState} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="rounded-card border border-slate-200 bg-white p-4 shadow-soft md:p-6">
          <ResumeFormStepper activeStep={activeStep} onStepChange={setActiveStep} />

          <div className="mt-6">
            {activeStep === "basic" ? (
              <BasicInfoForm
                onBasicInfoChange={(basicInfo) => updateResume((current) => ({ ...current, basicInfo }))}
                onTargetChange={(target) => updateResume((current) => ({ ...current, target }))}
                resume={resume}
              />
            ) : null}

            {activeStep === "education" ? (
              <EducationForm education={resume.education} onChange={(education) => updateResume((current) => ({ ...current, education }))} />
            ) : null}

            {activeStep === "experience" ? (
              <div className="grid gap-5">
                <ExperienceEditor items={resume.projects} onChange={(projects) => updateResume((current) => ({ ...current, projects }))} section="projects" />
                <ExperienceEditor items={resume.internships} onChange={(internships) => updateResume((current) => ({ ...current, internships }))} section="internships" />
                <ExperienceEditor
                  items={resume.campusExperiences}
                  onChange={(campusExperiences) => updateResume((current) => ({ ...current, campusExperiences }))}
                  section="campusExperiences"
                />
              </div>
            ) : null}

            {activeStep === "skills" ? (
              <SkillsForm
                certificates={resume.certificates}
                onCertificatesChange={(certificates) => updateResume((current) => ({ ...current, certificates }))}
                onSkillsChange={(skills) => updateResume((current) => ({ ...current, skills }))}
                skills={resume.skills}
              />
            ) : null}
          </div>

          <BuilderActionBar
            activeStep={activeStep}
            isLastStep={isLastStep}
            onBack={() => setActiveStep(previousStep(activeStep))}
            onNext={() => setActiveStep(nextStep(activeStep))}
            onPreview={() => setPreviewOpen(true)}
          />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ResumePreview resume={resume} />
          </div>
        </aside>
      </div>

      <PreviewDrawer onClose={() => setPreviewOpen(false)} open={previewOpen} resume={resume} />
    </div>
  );
}
