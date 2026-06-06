import { ButtonLink } from "@/components/ui/Button";
import { resourceResumeHelper } from "@/content/resources";

export function ResourceResumeHelper() {
  return (
    <section className="mt-10 rounded-[24px] bg-ink px-5 py-8 text-card md:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold">AI 简历辅助</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold">{resourceResumeHelper.title}</h2>
          <p className="mt-3 text-sm leading-7 text-card/75">{resourceResumeHelper.description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
          <ButtonLink href={resourceResumeHelper.primaryCTA.href} variant="secondary">
            {resourceResumeHelper.primaryCTA.label}
          </ButtonLink>
          <ButtonLink href={resourceResumeHelper.secondaryCTA.href} variant="darkOutline">
            {resourceResumeHelper.secondaryCTA.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
