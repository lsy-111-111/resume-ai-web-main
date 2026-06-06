"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { JobSelector } from "@/components/start/JobSelector";
import { PrivacyNoticeCard } from "@/components/start/PrivacyNoticeCard";
import { ResumeEntryChoice } from "@/components/start/ResumeEntryChoice";
import { StartActionBar } from "@/components/start/StartActionBar";
import { UserStageSelector } from "@/components/start/UserStageSelector";
import { startContent } from "@/content/start";
import { trackEvent } from "@/lib/analytics/track";
import { saveStartDraft } from "@/lib/draft/local-draft";
import type { ResumeEntryType, TargetJobId, UserStageId } from "@/types/start";

function normalizeEntry(entry: string | null): ResumeEntryType | null {
  if (entry === "optimize") {
    return "check";
  }

  if (entry === "check" || entry === "build") {
    return entry;
  }

  return null;
}

export function StartWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEntry = useMemo(() => normalizeEntry(searchParams.get("entry")), [searchParams]);
  const shouldStartAtEntryStep = searchParams.get("step") === "entry";

  const [stepIndex, setStepIndex] = useState(initialEntry && !shouldStartAtEntryStep ? 1 : 0);
  const [entryType, setEntryType] = useState<ResumeEntryType | null>(initialEntry);
  const [userStage, setUserStage] = useState<UserStageId | null>(null);
  const [targetJob, setTargetJob] = useState<TargetJobId | null>(null);

  const step = startContent.steps[stepIndex];
  const isFinalStep = stepIndex === startContent.steps.length - 1;
  const canContinue =
    (stepIndex === 0 && Boolean(entryType)) ||
    (stepIndex === 1 && Boolean(userStage)) ||
    (stepIndex === 2 && Boolean(targetJob));

  function handleBack() {
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function handleContinue() {
    if (!canContinue) {
      return;
    }

    if (!isFinalStep) {
      setStepIndex((current) => Math.min(startContent.steps.length - 1, current + 1));
      return;
    }

    if (!entryType || !userStage || !targetJob) {
      return;
    }

    saveStartDraft({ entryType, userStage, targetJob });
    trackEvent("start_completed", {
      entryType,
      userStage,
      targetJob
    });
    const choice = startContent.entryChoices.find((item) => item.id === entryType);
    router.push(choice?.nextRoute ?? "/builder");
  }

  return (
    <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="rounded-card border border-slate-200 bg-white p-4 shadow-soft md:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-sm font-semibold text-brand-700">{step.label} / 共 3 步</p>
            <h2 className="mt-2 text-xl font-bold text-slate-950 md:text-2xl">{step.title}</h2>
          </div>
          <div className="hidden gap-1 sm:flex" aria-label="开始流程进度">
            {startContent.steps.map((item, index) => (
              <span className={index <= stepIndex ? "h-2 w-8 rounded-full bg-brand-600" : "h-2 w-8 rounded-full bg-slate-200"} key={item.id} />
            ))}
          </div>
        </div>

        <div className="mt-6">
          {stepIndex === 0 ? <ResumeEntryChoice onChange={setEntryType} value={entryType} /> : null}
          {stepIndex === 1 ? <UserStageSelector onChange={setUserStage} value={userStage} /> : null}
          {stepIndex === 2 ? <JobSelector onChange={setTargetJob} value={targetJob} /> : null}
        </div>

        <StartActionBar
          canContinue={canContinue}
          canGoBack={stepIndex > 0}
          entryType={entryType}
          isFinalStep={isFinalStep}
          onBack={handleBack}
          onContinue={handleContinue}
        />
      </div>

      <PrivacyNoticeCard />
    </div>
  );
}
