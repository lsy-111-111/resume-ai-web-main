import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { homeContent } from "@/content/home";

export function PathSelectorSection() {
  const content = homeContent.pathSelector;

  return (
    <Section className="bg-white">
      <div className="text-center">
        <p className="text-sm font-semibold text-brand-700">双路径开始</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-950 md:text-4xl">{content.title}</h2>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {content.paths.map((path) => (
          <Card className="flex flex-col justify-between" key={path.title}>
            <div>
              <h3 className="text-xl font-semibold text-slate-950">{path.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{path.description}</p>
            </div>
            <ButtonLink className="mt-6" href={path.cta.href}>
              {path.cta.label}
            </ButtonLink>
          </Card>
        ))}
      </div>
      {content.trustItems.length ? (
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-slate-500">
          {content.trustItems.map((item) => (
            <span className="rounded-full bg-slate-100 px-3 py-1" key={item}>
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </Section>
  );
}
