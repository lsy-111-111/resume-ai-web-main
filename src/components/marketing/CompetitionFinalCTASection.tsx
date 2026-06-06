import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export function CompetitionFinalCTASection() {
  return (
    <Section className="bg-paper pb-24">
      <div className="rounded-[28px] border border-ink/15 bg-card px-5 py-10 text-center shadow-soft md:px-10 md:py-14">
        <p className="text-sm font-semibold text-gold-dark">开始路径</p>
        <h2 className="mx-auto mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight text-ink md:text-5xl">
          从一场适合你的比赛开始
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          先查竞赛信息，再准备资料。完成项目后，用 AI 把竞赛经历整理成可投递的简历表达。
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/competitions">查竞赛信息</ButtonLink>
          <ButtonLink href="/resources" variant="outline">
            找竞赛资源
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
