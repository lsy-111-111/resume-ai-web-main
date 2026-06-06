"use client";

import { Button } from "@/components/ui/Button";
import { ResumePreview } from "@/components/resume/ResumePreview";
import type { Resume } from "@/types/resume";

type PreviewDrawerProps = {
  open: boolean;
  resume: Resume;
  onClose: () => void;
};

export function PreviewDrawer({ open, resume, onClose }: PreviewDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden">
      <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-slate-50 p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-950">简历预览</h2>
          <Button onClick={onClose} variant="outline">
            关闭
          </Button>
        </div>
        <ResumePreview resume={resume} />
      </div>
    </div>
  );
}
