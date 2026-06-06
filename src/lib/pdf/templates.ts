import { getResumeTemplate, type ResumeTemplate, type ResumeTemplateId, type ResumeTemplateSectionKey } from "@/content/templates";
import type { EducationItem, ExperienceItem, Resume } from "@/types/resume";
import { sanitizeResume } from "./sanitize-resume";

function getTemplate(templateId: ResumeTemplateId): ResumeTemplate {
  return getResumeTemplate(templateId);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function text(value: string | null | undefined) {
  return escapeHtml(value ?? "");
}

function dateRange(startDate: string, endDate: string) {
  return [startDate, endDate].filter(Boolean).join(" - ");
}

function renderParagraph(value: string) {
  if (!value) {
    return "";
  }

  return `<p>${text(value).replace(/\n/g, "<br />")}</p>`;
}

function renderSection(title: string, body: string) {
  if (!body.trim()) {
    return "";
  }

  return `<section class="section"><h2>${text(title)}</h2>${body}</section>`;
}

function renderEducation(items: EducationItem[]) {
  return items
    .map((item) => {
      const title = [item.school, item.major, item.degree].filter(Boolean).join(" / ");
      return `
        <article class="entry">
          <div class="entry-head">
            <strong>${text(title || "教育经历")}</strong>
            <span>${text(dateRange(item.startDate, item.endDate))}</span>
          </div>
          ${renderParagraph(item.highlights)}
        </article>
      `;
    })
    .join("");
}

function renderExperience(items: ExperienceItem[]) {
  return items
    .map((item) => {
      const heading = [item.organization, item.title].filter(Boolean).join(" / ");
      return `
        <article class="entry">
          <div class="entry-head">
            <strong>${text(heading || "经历")}</strong>
            <span>${text(dateRange(item.startDate, item.endDate))}</span>
          </div>
          ${renderParagraph(item.description)}
          ${renderParagraph(item.result)}
        </article>
      `;
    })
    .join("");
}

function renderSkills(resume: Resume) {
  const skills = resume.skills.map((item) => [item.name, item.level].filter(Boolean).join(" / "));
  const certificates = resume.certificates.map((item) => [item.name, item.issuedBy, item.issuedAt].filter(Boolean).join(" / "));
  const items = [...skills, ...certificates].filter(Boolean);

  if (items.length === 0) {
    return "";
  }

  return `<div class="chips">${items.map((item) => `<span>${text(item)}</span>`).join("")}</div>`;
}

function renderSectionByKey(resume: Resume, key: ResumeTemplateSectionKey) {
  const sections: Record<ResumeTemplateSectionKey, string> = {
    education: renderSection("教育经历", renderEducation(resume.education)),
    projects: renderSection("项目经历", renderExperience(resume.projects)),
    internships: renderSection("实习经历", renderExperience(resume.internships)),
    campus: renderSection("校园经历", renderExperience(resume.campusExperiences)),
    skills: renderSection("技能与证书", renderSkills(resume))
  };

  return sections[key];
}

function renderOrderedSections(resume: Resume, template: ResumeTemplate, keys: readonly ResumeTemplateSectionKey[] = template.sectionOrder) {
  return keys.map((key) => renderSectionByKey(resume, key)).join("");
}

export function buildResumePdfHtml(inputResume: Resume, selectedTemplateId?: ResumeTemplateId) {
  const resume = sanitizeResume({
    ...inputResume,
    templateId: selectedTemplateId ?? inputResume.templateId
  });
  const template = getTemplate(resume.templateId);
  const contact = [resume.basicInfo.phone, resume.basicInfo.email, resume.basicInfo.location].filter(Boolean).join(" | ");
  const target = [resume.target.jobTitle, resume.target.industry, resume.target.city].filter(Boolean).join(" / ");
  const sidebarSections = template.sectionOrder.filter((section) => section === "education" || section === "skills");
  const mainSections = template.sectionOrder.filter((section) => section !== "education" && section !== "skills");
  const useSidebarLayout = template.layout === "left-rail" || template.layout === "two-column";
  const headerHtml = `
      <header>
        <h1>${text(resume.basicInfo.name || "姓名")}</h1>
        ${contact ? `<div class="contact">${text(contact)}</div>` : ""}
        ${target ? `<div class="target">求职目标：${text(target)}</div>` : ""}
      </header>
  `;
  const bodyHtml = useSidebarLayout
    ? `
      <div class="layout-grid">
        <aside class="side-panel">
          ${headerHtml}
          ${renderOrderedSections(resume, template, sidebarSections)}
        </aside>
        <div class="main-panel">
          ${renderOrderedSections(resume, template, mainSections)}
        </div>
      </div>
    `
    : `
      ${headerHtml}
      <div class="${template.layout === "timeline" ? "timeline" : ""}">
        ${renderOrderedSections(resume, template)}
      </div>
    `;

  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>${text(resume.basicInfo.name || "学生简历")}</title>
    <style>
      @page {
        size: A4;
        margin: 12mm 13mm;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        color: #0f172a;
        font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", Arial, sans-serif;
        font-size: ${template.density === "compact" ? "9.8pt" : "10.5pt"};
        line-height: ${template.density === "airy" ? "1.68" : "1.56"};
      }

      .resume {
        min-height: 100%;
        border-top: ${template.layout === "top-band" ? "0" : `5px solid ${template.accent}`};
        padding-top: 18px;
      }

      header {
        text-align: center;
        ${template.layout === "top-band" ? `background: ${template.accent}; border-radius: 8px; color: #fff; padding: 16px;` : ""}
      }

      h1 {
        margin: 0;
        font-size: 22pt;
        letter-spacing: 0;
      }

      .contact,
      .target {
        margin-top: 6px;
        color: ${template.layout === "top-band" ? "rgba(255,255,255,0.82)" : "#475569"};
        font-size: 9.5pt;
      }

      .target {
        color: ${template.layout === "top-band" ? "#fff" : template.accent};
        font-weight: 700;
      }

      .layout-grid {
        display: grid;
        gap: 16px;
        grid-template-columns: ${template.layout === "two-column" ? "1.35fr 2fr" : "1fr 2fr"};
      }

      .side-panel {
        background: ${template.softAccent};
        border-radius: 8px;
        padding: 14px;
      }

      .main-panel {
        min-width: 0;
      }

      .section {
        break-inside: avoid;
        margin-top: 15px;
      }

      .side-panel .section:first-of-type,
      .main-panel .section:first-of-type {
        margin-top: 0;
      }

      h2 {
        margin: 0 0 7px;
        border-bottom: 1px solid #cbd5e1;
        color: ${template.accent};
        font-size: 12pt;
        letter-spacing: 0;
        padding-bottom: 4px;
      }

      .entry {
        break-inside: avoid;
        margin-top: 8px;
      }

      .timeline .section {
        border-left: 2px solid ${template.softAccent};
        padding-left: 10px;
      }

      .entry-head {
        align-items: baseline;
        display: flex;
        gap: 12px;
        justify-content: space-between;
      }

      .entry-head strong {
        font-size: 10.8pt;
      }

      .entry-head span {
        color: #64748b;
        flex-shrink: 0;
        font-size: 9pt;
      }

      p {
        margin: 5px 0 0;
        white-space: normal;
      }

      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .chips span {
        border: 1px solid #cbd5e1;
        border-radius: 999px;
        padding: 3px 8px;
      }
    </style>
  </head>
  <body>
    <main class="resume">
      ${bodyHtml}
    </main>
  </body>
</html>`;
}
