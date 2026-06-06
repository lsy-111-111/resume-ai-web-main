import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";

export function ResumeHelperBand() {
  return (
    <Section className="bg-paper py-10 md:py-12">
      <div className="rounded-[26px] bg-ink px-5 py-8 text-card md:px-8 md:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold">AI 简历辅助</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">参加竞赛之后，不要让经历只停留在证书里</h2>
            <p className="mt-3 text-sm leading-7 text-card/75">
              把项目背景、个人分工、技术方法、过程证据和成果说明整理成简历表达，后续投实习和校招时能直接复用。
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href="/start?entry=build" variant="secondary">
              整理我的竞赛经历
            </ButtonLink>
            <ButtonLink href="/templates" variant="darkOutline">
              查看简历模板
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
