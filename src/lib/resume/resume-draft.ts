import type { Resume } from "@/types/resume";
import { getResumeTemplate } from "@/content/templates";

export const RESUME_DRAFT_STORAGE_KEY = "resume-ai:resume-draft";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isResume(value: unknown): value is Resume {
  if (!value || typeof value !== "object") {
    return false;
  }

  const resume = value as Partial<Resume>;
  return Boolean(
    resume.basicInfo &&
      resume.target &&
      Array.isArray(resume.education) &&
      Array.isArray(resume.internships) &&
      Array.isArray(resume.projects) &&
      Array.isArray(resume.campusExperiences) &&
      Array.isArray(resume.skills) &&
      Array.isArray(resume.certificates) &&
      resume.templateId &&
      resume.diagnosisSummary &&
      resume.updatedAt
  );
}

export function readResumeDraft(): Resume | null {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(RESUME_DRAFT_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!isResume(parsed)) {
      return null;
    }

    return {
      ...parsed,
      templateId: getResumeTemplate(parsed.templateId).id
    };
  } catch {
    return null;
  }
}

export function saveResumeDraft(resume: Resume) {
  if (!canUseStorage()) {
    return false;
  }

  try {
    window.localStorage.setItem(RESUME_DRAFT_STORAGE_KEY, JSON.stringify(resume));
    return true;
  } catch {
    return false;
  }
}

export function clearResumeDraft() {
  if (canUseStorage()) {
    window.localStorage.removeItem(RESUME_DRAFT_STORAGE_KEY);
  }
}
