import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { homeContent } from "@/content/home";

export function PainPointsSection() {
  const content = homeContent.painPoints;

  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-start">
        <div>
          <p className="text-sm font-semibold text-brand-700">常见卡点</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">{content.title}</h2>
          <ButtonLink className="mt-6" href={content.cta.href} variant="outline">
            {content.cta.label}
          </ButtonLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {content.items.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
