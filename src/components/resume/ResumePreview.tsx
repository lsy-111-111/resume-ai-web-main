import type { CSSProperties, ReactNode } from "react";
import { getResumeTemplate, type ResumeTemplateSectionKey } from "@/content/templates";
import type { ExperienceItem, Resume } from "@/types/resume";
import { cn } from "@/lib/utils";

function hasText(value: string | null | undefined) {
  return Boolean(value && value.trim());
}

function dateRange(startDate: string, endDate: string) {
  if (!startDate && !endDate) {
    return "";
  }

  return [startDate, endDate].filter(Boolean).join(" - ");
}

function PreviewSection({ accent = true, title, children }: { accent?: boolean; title: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      <h3
        className={cn(
          "border-b pb-1 text-sm font-bold",
          accent ? "border-[var(--template-soft)] text-[var(--template-accent)]" : "border-slate-300 text-slate-950"
        )}
      >
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function ExperienceList({ items }: { items: ExperienceItem[] }) {
  const visibleItems = items.filter((item) => hasText(item.organization) || hasText(item.title) || hasText(item.description) || hasText(item.result));

  if (visibleItems.length === 0) {
    return <p className="text-sm text-slate-400">本模块暂未填写。</p>;
  }

  return (
    <div className="grid gap-4">
      {visibleItems.map((item) => (
        <article key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-semibold text-slate-950">{item.organization || "未命名经历"}</p>
            <p className="text-xs text-slate-500">{dateRange(item.startDate, item.endDate)}</p>
          </div>
          {hasText(item.title) ? <p className="mt-1 text-sm text-slate-600">{item.title}</p> : null}
          {hasText(item.description) ? <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">{item.description}</p> : null}
          {hasText(item.result) ? <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">{item.result}</p> : null}
        </article>
      ))}
    </div>
  );
}

function EducationSection({ resume }: { resume: Resume }) {
  return (
    <PreviewSection title="教育经历">
      {resume.education.some((item) => hasText(item.school) || hasText(item.major)) ? (
        <div className="grid gap-3">
          {resume.education.map((item) => (
            <article key={item.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-950">{[item.school, item.major, item.degree].filter(Boolean).join(" / ") || "教育经历"}</p>
                <p className="text-xs text-slate-500">{dateRange(item.startDate, item.endDate)}</p>
              </div>
              {hasText(item.highlights) ? <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">{item.highlights}</p> : null}
            </article>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">教育经历暂未填写。</p>
      )}
    </PreviewSection>
  );
}

function SkillsSection({ resume, compact = false }: { compact?: boolean; resume: Resume }) {
  const items = [...resume.skills.map((item) => [item.name, item.level].filter(Boolean).join(" / ")), ...resume.certificates.map((item) => item.name)].filter(Boolean);

  return (
    <PreviewSection accent={!compact} title="技能证书">
      {items.length ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span className="rounded-full bg-[var(--template-soft)] px-3 py-1 text-xs font-semibold text-slate-700" key={item}>
              {item}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">技能证书暂未填写。</p>
      )}
    </PreviewSection>
  );
}

function SectionByKey({ sectionKey, resume }: { resume: Resume; sectionKey: ResumeTemplateSectionKey }) {
  switch (sectionKey) {
    case "education":
      return <EducationSection resume={resume} />;
    case "projects":
      return (
        <PreviewSection title="项目经历">
          <ExperienceList items={resume.projects} />
        </PreviewSection>
      );
    case "internships":
      return (
        <PreviewSection title="实习经历">
          <ExperienceList items={resume.internships} />
        </PreviewSection>
      );
    case "campus":
      return (
        <PreviewSection title="校园经历">
          <ExperienceList items={resume.campusExperiences} />
        </PreviewSection>
      );
    case "skills":
      return <SkillsSection resume={resume} />;
  }
}

function Header({ resume }: { resume: Resume }) {
  const contact = [resume.basicInfo.phone, resume.basicInfo.email, resume.basicInfo.location].filter(Boolean).join(" | ");
  const target = [resume.target.jobTitle, resume.target.industry, resume.target.city].filter(Boolean).join(" / ");

  return (
    <header className="text-center">
      <h2 className="text-2xl font-bold text-slate-950">{resume.basicInfo.name || "姓名"}</h2>
      {contact ? <p className="mt-2 text-sm text-slate-600">{contact}</p> : null}
      {hasText(target) ? <p className="mt-3 text-sm font-semibold text-[var(--template-accent)]">求职目标：{target}</p> : null}
    </header>
  );
}

function EmptyPreview() {
  return (
    <div className="flex min-h-[520px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
      <div>
        <p className="text-base font-semibold text-slate-900">简历预览会随着填写自动生成</p>
        <p className="mt-2 text-sm leading-6 text-slate-500">先填写姓名、学校或一条项目经历，就能看到排版效果。</p>
      </div>
    </div>
  );
}

function hasAnyResumeContent(resume: Resume) {
  return (
    hasText(resume.basicInfo.name) ||
    hasText(resume.target.jobTitle) ||
    resume.education.some((item) => hasText(item.school) || hasText(item.major)) ||
    resume.projects.some((item) => hasText(item.organization) || hasText(item.description))
  );
}

export function ResumePreview({ resume }: { resume: Resume }) {
  const template = getResumeTemplate(resume.templateId);
  const style = {
    "--template-accent": template.accent,
    "--template-soft": template.softAccent
  } as CSSProperties;
  const hasAnyContent = hasAnyResumeContent(resume);
  const mainSections = template.sectionOrder.filter((section) => section !== "skills");

  return (
    <div
      className={cn(
        "min-h-[720px] rounded-card border border-slate-200 bg-white p-6 shadow-soft",
        template.density === "compact" ? "text-[13px]" : "text-sm",
        template.layout === "top-band" ? "border-t-8 border-t-[var(--template-accent)]" : ""
      )}
      style={style}
    >
      {!hasAnyContent ? (
        <EmptyPreview />
      ) : template.layout === "left-rail" || template.layout === "two-column" ? (
        <div className="grid gap-5 md:grid-cols-[0.34fr_0.66fr]">
          <aside className="rounded-2xl bg-[var(--template-soft)] p-4">
            <Header resume={resume} />
            <SkillsSection compact resume={resume} />
          </aside>
          <main>
            {mainSections.map((section) => (
              <SectionByKey key={section} resume={resume} sectionKey={section} />
            ))}
          </main>
        </div>
      ) : (
        <>
          {template.layout === "top-band" ? (
            <div className="rounded-2xl bg-[var(--template-accent)] p-5 text-white">
              <header className="text-center">
                <h2 className="text-2xl font-bold">{resume.basicInfo.name || "姓名"}</h2>
                {[resume.basicInfo.phone, resume.basicInfo.email, resume.basicInfo.location].filter(Boolean).length ? (
                  <p className="mt-2 text-sm text-white/80">{[resume.basicInfo.phone, resume.basicInfo.email, resume.basicInfo.location].filter(Boolean).join(" | ")}</p>
                ) : null}
                {hasText(resume.target.jobTitle) ? <p className="mt-3 text-sm font-semibold text-white">求职目标：{resume.target.jobTitle}</p> : null}
              </header>
            </div>
          ) : (
            <Header resume={resume} />
          )}

          <main className={template.layout === "timeline" ? "border-l-2 border-[var(--template-soft)] pl-4" : ""}>
            {template.sectionOrder.map((section) => (
              <SectionByKey key={section} resume={resume} sectionKey={section} />
            ))}
          </main>
        </>
      )}
    </div>
  );
}
