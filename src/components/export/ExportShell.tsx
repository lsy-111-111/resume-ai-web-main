"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { exportPage } from "@/content/export";
import { resumeTemplates } from "@/content/templates";
import { trackEvent } from "@/lib/analytics/track";
import { readResumeDraft } from "@/lib/resume/resume-draft";
import type { Resume } from "@/types/resume";

type ExportStatus = "loading" | "empty" | "ready" | "generating" | "success" | "error";

function hasText(value: string) {
  return value.trim().length > 0;
}

function hasExportableContent(resume: Resume) {
  return (
    hasText(resume.basicInfo.name) ||
    hasText(resume.basicInfo.school) ||
    resume.education.some((item) => hasText(item.school) || hasText(item.major) || hasText(item.highlights)) ||
    resume.projects.some((item) => hasText(item.organization) || hasText(item.title) || hasText(item.description)) ||
    resume.internships.some((item) => hasText(item.organization) || hasText(item.title) || hasText(item.description)) ||
    resume.campusExperiences.some((item) => hasText(item.organization) || hasText(item.title) || hasText(item.description))
  );
}

function downloadBlob(url: string, fileName: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
}

export function ExportShell() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [status, setStatus] = useState<ExportStatus>("loading");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const fileName = "resume.pdf";

  useEffect(() => {
    const storedResume = readResumeDraft();
    setResume(storedResume);
    setStatus(storedResume && hasExportableContent(storedResume) ? "ready" : "empty");
  }, []);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const templateName = useMemo(() => {
    return resumeTemplates.find((template) => template.id === resume?.templateId)?.name ?? resumeTemplates[0].name;
  }, [resume?.templateId]);

  async function generatePdf() {
    if (!resume) {
      return;
    }

    setStatus("generating");
    const startedAt = performance.now();
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }

    try {
      const response = await fetch("/api/export/pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          resume,
          templateId: resume.templateId
        })
      });

      if (!response.ok) {
        throw new Error("PDF_EXPORT_FAILED");
      }

      const blob = await response.blob();
      const nextUrl = URL.createObjectURL(blob);
      setPdfUrl(nextUrl);
      setStatus("success");
      trackEvent("pdf_export_completed", {
        templateId: resume.templateId,
        duration: Math.round(performance.now() - startedAt),
        pageCount: null
      });
      downloadBlob(nextUrl, fileName);
    } catch {
      setStatus("error");
    }
  }

  if (status === "loading") {
    return (
      <Card>
        <p className="text-sm text-slate-500">{exportPage.loadingTitle}</p>
      </Card>
    );
  }

  if (status === "empty" || !resume) {
    return (
      <Card>
        <h2 className="text-xl font-bold text-slate-950">{exportPage.emptyTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{exportPage.emptyDescription}</p>
        <ButtonLink className="mt-5" href="/builder">
          {exportPage.emptyCTA}
        </ButtonLink>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px]">
      <div className="order-2 lg:order-1">
        <ResumePreview resume={resume} />
      </div>

      <aside className="order-1 lg:order-2">
        <Card className="lg:sticky lg:top-24">
          <p className="text-sm font-semibold text-brand-700">{templateName}</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">{exportPage.title}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{exportPage.description}</p>

          <div className="mt-5 grid gap-3">
            <Button disabled={status === "generating"} onClick={generatePdf}>
              {status === "generating" ? exportPage.generatingText : status === "error" ? exportPage.retryLabel : exportPage.downloadLabel}
            </Button>
            {pdfUrl ? (
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-button border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-300 hover:text-brand-700"
                download={fileName}
                href={pdfUrl}
              >
                {exportPage.downloadLabel}
              </a>
            ) : null}
            <ButtonLink href="/templates" variant="outline">
              {exportPage.chooseTemplateLabel}
            </ButtonLink>
          </div>

          {status === "success" ? (
            <div className="mt-5 rounded-lg border border-mint-500 bg-mint-50 p-4">
              <p className="text-sm font-semibold text-slate-950">{exportPage.successTitle}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{exportPage.successDescription}</p>
            </div>
          ) : null}

          {status === "error" ? (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-800">{exportPage.errorTitle}</p>
              <p className="mt-1 text-sm leading-6 text-red-700">{exportPage.errorDescription}</p>
            </div>
          ) : null}

          <p className="mt-5 text-xs leading-5 text-slate-500">{exportPage.privacyNote}</p>
        </Card>
      </aside>
    </div>
  );
}
