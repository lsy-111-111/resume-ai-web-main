import { ButtonLink } from "@/components/ui/Button";

export function ResourcePageHero() {
  return (
    <section className="rounded-[28px] bg-ink px-5 py-10 text-card shadow-soft md:px-10 md:py-14">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold text-gold">竞赛资源库</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">
          按备赛阶段找到你现在需要的资料
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-card/75">
          这里不是文章列表，而是一张资料导航桌面：从查赛制、写策划书、准备 PPT，到赛后整理简历素材，都能找到下一步入口。
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/competitions" variant="secondary">
            先查竞赛信息
          </ButtonLink>
          <ButtonLink href="/start?entry=build" variant="darkOutline">
            整理竞赛经历
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
