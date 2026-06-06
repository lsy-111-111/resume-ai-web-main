import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { homeContent } from "@/content/home";
import { resumeTemplates } from "@/content/templates";

export function ScenarioTemplateSection() {
  const content = homeContent.scenarios;

  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold text-brand-700">场景和模板</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">{content.title}</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
            {content.items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={content.primaryCTA.href}>{content.primaryCTA.label}</ButtonLink>
            <ButtonLink href={content.secondaryCTA.href} variant="outline">
              {content.secondaryCTA.label}
            </ButtonLink>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {resumeTemplates.slice(0, 4).map((template) => (
            <Card className="min-h-44" key={template.id}>
              <div className="mb-4 h-20 rounded-card bg-[linear-gradient(135deg,#EFF5FF,#EAFBF6)] p-3">
                <div className="h-2 w-24 rounded-full bg-brand-500/70" />
                <div className="mt-3 h-2 w-32 rounded-full bg-slate-300" />
                <div className="mt-3 h-2 w-20 rounded-full bg-slate-300" />
              </div>
              <h3 className="font-semibold text-slate-950">{template.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{template.scenario}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
