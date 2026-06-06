import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { homeContent } from "@/content/home";

export function ResultPreviewSection() {
  const content = homeContent.resultPreview;

  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-sm font-semibold text-brand-700">诊断报告样例</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">{content.title}</h2>
          <ButtonLink className="mt-6" href={content.cta.href}>
            {content.cta.label}
          </ButtonLink>
        </div>
        <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-soft">
          <div className="grid gap-3 sm:grid-cols-3">
            {content.metrics.map((metric) => (
              <div className="rounded-card bg-slate-50 p-4" key={metric.label}>
                <p className="text-sm font-medium text-slate-500">{metric.label}</p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">{metric.value}</p>
                <p className="mt-3 text-xs leading-5 text-slate-500">{metric.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-card border border-slate-200 p-4">
            <p className="text-sm font-semibold text-slate-950">前三个关键问题</p>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
              {content.issues.map((issue, index) => (
                <li key={issue}>
                  {index + 1}. {issue}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
