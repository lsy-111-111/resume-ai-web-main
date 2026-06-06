import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { homeContent } from "@/content/home";

export function FinalCTASection() {
  const content = homeContent.finalCTA;

  return (
    <Section>
      <div className="rounded-[24px] bg-slate-950 px-5 py-10 text-center text-white md:px-10 md:py-14">
        <h2 className="text-3xl font-semibold md:text-4xl">{content.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">{content.description}</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={content.primaryCTA.href}>{content.primaryCTA.label}</ButtonLink>
          <ButtonLink href={content.secondaryCTA.href} variant="secondary">
            {content.secondaryCTA.label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
