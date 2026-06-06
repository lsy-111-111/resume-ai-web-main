import { ButtonLink } from "@/components/ui/Button";
import { competitions } from "@/content/competitions";

export function CompetitionPageHero() {
  return (
    <section className="rounded-[28px] bg-ink px-5 py-10 text-card shadow-soft md:px-10 md:py-14">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div>
          <p className="text-sm font-semibold text-gold">竞赛信息库</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-6xl">
            找到适合你的大学生竞赛入口
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-card/75">
            按赛道浏览创新创业、科技工程、职业规划、数字媒体、人工智能、机械设计等方向，先判断是否适合，再进入官方页面核验报名要求。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/resources" variant="secondary">
              找竞赛资源
            </ButtonLink>
            <ButtonLink href="/start?entry=build" variant="darkOutline">
              整理竞赛经历
            </ButtonLink>
          </div>
        </div>
        <div className="grid gap-3 rounded-[22px] border border-card/15 bg-card/8 p-5">
          <p className="text-sm font-semibold text-card">当前收录</p>
          <p className="font-serif text-5xl font-semibold text-gold">{competitions.length}</p>
          <p className="text-sm leading-6 text-card/70">条来自文档整理的赛事入口，全部保留官方来源链接。</p>
        </div>
      </div>
    </section>
  );
}
