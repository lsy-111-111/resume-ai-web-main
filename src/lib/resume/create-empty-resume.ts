import { jobCategories, userStages } from "@/content/jobs";
import { defaultTemplateId } from "@/content/templates";
import type { StartDraft } from "@/types/start";
import type { EducationItem, ExperienceItem, Resume } from "@/types/resume";

function createId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createEducationItem(): EducationItem {
  return {
    id: createId("edu"),
    school: "",
    major: "",
    degree: "",
    startDate: "",
    endDate: "",
    highlights: ""
  };
}

export function createExperienceItem(): ExperienceItem {
  return {
    id: createId("exp"),
    organization: "",
    title: "",
    startDate: "",
    endDate: "",
    description: "",
    result: ""
  };
}

export function createEmptyResume(startDraft?: StartDraft | null): Resume {
  const targetJob = jobCategories.find((job) => job.id === startDraft?.targetJob);
  const userStage = userStages.find((stage) => stage.id === startDraft?.userStage);

  return {
    basicInfo: {
      name: "",
      phone: "",
      email: "",
      school: "",
      major: "",
      degree: "",
      graduationDate: "",
      location: ""
    },
    target: {
      jobTitle: targetJob?.label ?? "",
      industry: "",
      city: "",
      stage: userStage?.label ?? "",
      keywords: targetJob ? [...targetJob.keywords] : []
    },
    education: [createEducationItem()],
    internships: [],
    projects: [createExperienceItem()],
    campusExperiences: [],
    skills: [],
    certificates: [],
    templateId: defaultTemplateId,
    diagnosisSummary: {
      score: null,
      topIssues: [],
      updatedAt: null
    },
    updatedAt: new Date().toISOString()
  };
}
