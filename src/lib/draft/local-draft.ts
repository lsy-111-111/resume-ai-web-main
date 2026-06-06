import type { StartDraft } from "@/types/start";

export const START_DRAFT_STORAGE_KEY = "resume-ai:start-draft";

type StartDraftInput = Pick<StartDraft, "entryType" | "userStage" | "targetJob">;

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function isStartDraft(value: unknown): value is StartDraft {
  if (!value || typeof value !== "object") {
    return false;
  }

  const draft = value as Partial<StartDraft>;
  return Boolean(draft.entryType && draft.userStage && draft.targetJob && draft.createdAt && draft.updatedAt);
}

export function readStartDraft(): StartDraft | null {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(START_DRAFT_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;
    return isStartDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveStartDraft(input: StartDraftInput): StartDraft | null {
  if (!canUseStorage()) {
    return null;
  }

  const previous = readStartDraft();
  const now = new Date().toISOString();
  const draft: StartDraft = {
    ...input,
    source: "start",
    createdAt: previous?.createdAt ?? now,
    updatedAt: now
  };

  window.localStorage.setItem(START_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  return draft;
}

export function clearStartDraft() {
  if (canUseStorage()) {
    window.localStorage.removeItem(START_DRAFT_STORAGE_KEY);
  }
}
