"use client";

import { Button } from "@/components/ui/Button";
import { startContent } from "@/content/start";
import type { ResumeEntryType } from "@/types/start";

type StartActionBarProps = {
  canGoBack: boolean;
  canContinue: boolean;
  entryType: ResumeEntryType | null;
  isFinalStep: boolean;
  onBack: () => void;
  onContinue: () => void;
};

function getActionLabel(entryType: ResumeEntryType | null, isFinalStep: boolean) {
  if (!isFinalStep) {
    return startContent.actions.next;
  }

  if (!entryType) {
    return startContent.actions.next;
  }

  return startContent.actions[entryType];
}

export function StartActionBar({ canGoBack, canContinue, entryType, isFinalStep, onBack, onContinue }: StartActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-5 py-3 shadow-soft backdrop-blur md:static md:mt-8 md:rounded-card md:border md:p-4">
      <div className="mx-auto flex max-w-4xl gap-3">
        <Button className="min-w-24 flex-1 md:flex-none" disabled={!canGoBack} onClick={onBack} variant="outline">
          {startContent.actions.back}
        </Button>
        <Button className="flex-[2]" disabled={!canContinue} onClick={onContinue}>
          {getActionLabel(entryType, isFinalStep)}
        </Button>
      </div>
    </div>
  );
}
