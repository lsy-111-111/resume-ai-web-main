import type { CertificateItem, EducationItem, ExperienceItem, Resume, SkillItem } from "@/types/resume";

const MAX_FIELD_LENGTH = 240;
const MAX_PARAGRAPH_LENGTH = 1400;

function cleanText(value: string, maxLength = MAX_FIELD_LENGTH) {
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

function hasAnyText(values: string[]) {
  return values.some((value) => cleanText(value).length > 0);
}

function sanitizeEducation(item: EducationItem): EducationItem | null {
  const education = {
    ...item,
    school: cleanText(item.school),
    major: cleanText(item.major),
    degree: cleanText(item.degree),
    startDate: cleanText(item.startDate, 40),
    endDate: cleanText(item.endDate, 40),
    highlights: cleanText(item.highlights, MAX_PARAGRAPH_LENGTH)
  };

  return hasAnyText([education.school, education.major, education.degree, education.highlights]) ? education : null;
}

function sanitizeExperience(item: ExperienceItem): ExperienceItem | null {
  const experience = {
    ...item,
    organization: cleanText(item.organization),
    title: cleanText(item.title),
    startDate: cleanText(item.startDate, 40),
    endDate: cleanText(item.endDate, 40),
    description: cleanText(item.description, MAX_PARAGRAPH_LENGTH),
    result: cleanText(item.result, MAX_PARAGRAPH_LENGTH)
  };

  return hasAnyText([experience.organization, experience.title, experience.description, experience.result]) ? experience : null;
}

function sanitizeSkill(item: SkillItem): SkillItem | null {
  const skill = {
    ...item,
    name: cleanText(item.name, 80),
    level: cleanText(item.level, 80)
  };

  return hasAnyText([skill.name, skill.level]) ? skill : null;
}

function sanitizeCertificate(item: CertificateItem): CertificateItem | null {
  const certificate = {
    ...item,
    name: cleanText(item.name, 120),
    issuedBy: cleanText(item.issuedBy, 120),
    issuedAt: cleanText(item.issuedAt, 40)
  };

  return hasAnyText([certificate.name, certificate.issuedBy, certificate.issuedAt]) ? certificate : null;
}

function filterNullable<T>(items: Array<T | null>) {
  return items.filter((item): item is T => Boolean(item));
}

export function sanitizeResume(resume: Resume): Resume {
  return {
    ...resume,
    basicInfo: {
      name: cleanText(resume.basicInfo.name, 80),
      phone: cleanText(resume.basicInfo.phone, 60),
      email: cleanText(resume.basicInfo.email, 120),
      school: cleanText(resume.basicInfo.school, 120),
      major: cleanText(resume.basicInfo.major, 120),
      degree: cleanText(resume.basicInfo.degree, 80),
      graduationDate: cleanText(resume.basicInfo.graduationDate, 40),
      location: cleanText(resume.basicInfo.location, 80)
    },
    target: {
      jobTitle: cleanText(resume.target.jobTitle, 120),
      industry: cleanText(resume.target.industry, 120),
      city: cleanText(resume.target.city, 80),
      stage: cleanText(resume.target.stage, 80),
      keywords: resume.target.keywords.map((keyword) => cleanText(keyword, 60)).filter(Boolean).slice(0, 12)
    },
    education: filterNullable(resume.education.map(sanitizeEducation)).slice(0, 4),
    internships: filterNullable(resume.internships.map(sanitizeExperience)).slice(0, 5),
    projects: filterNullable(resume.projects.map(sanitizeExperience)).slice(0, 6),
    campusExperiences: filterNullable(resume.campusExperiences.map(sanitizeExperience)).slice(0, 5),
    skills: filterNullable(resume.skills.map(sanitizeSkill)).slice(0, 24),
    certificates: filterNullable(resume.certificates.map(sanitizeCertificate)).slice(0, 12),
    diagnosisSummary: {
      score: resume.diagnosisSummary.score,
      topIssues: resume.diagnosisSummary.topIssues.map((issue) => cleanText(issue, 160)).filter(Boolean).slice(0, 5),
      updatedAt: resume.diagnosisSummary.updatedAt ? cleanText(resume.diagnosisSummary.updatedAt, 80) : null
    },
    updatedAt: cleanText(resume.updatedAt, 80)
  };
}
