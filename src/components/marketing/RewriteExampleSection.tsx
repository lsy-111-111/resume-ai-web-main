import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { homeContent } from "@/content/home";

export function RewriteExampleSection() {
  const content = homeContent.rewriteExample;

  return (
    <Section className="bg-white">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold text-brand-700">改写前后对比</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-950 md:text-4xl">{content.title}</h2>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-card border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-500">改写前</p>
          <p className="mt-4 text-lg leading-8 text-slate-700">{content.before}</p>
        </div>
        <div className="rounded-card border border-mint-500/30 bg-mint-50 p-5">
          <p className="text-sm font-semibold text-mint-500">改写后</p>
          <p className="mt-4 text-lg leading-8 text-slate-950">{content.after}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-col items-center gap-4 text-center">
        <p className="max-w-2xl text-sm leading-6 text-slate-600">{content.note}</p>
        <ButtonLink href={content.cta.href} variant="outline">
          {content.cta.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
