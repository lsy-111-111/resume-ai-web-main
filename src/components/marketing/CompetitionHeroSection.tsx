import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

const entryCards = [
  {
    eyebrow: "01 / 赛事入口",
    title: "竞赛信息",
    description: "按赛道浏览适合大学生关注的赛事入口，先判断方向，再进入官方页面核验报名要求。",
    href: "/competitions"
  },
  {
    eyebrow: "02 / 成果图库",
    title: "竞赛资源",
    description: "集中查看项目里的竞赛成果与证书图片，方便浏览、核对、整理和展示。",
    href: "/resources"
  },
  {
    eyebrow: "03 / 简历表达",
    title: "AI 简历辅助",
    description: "把竞赛经历拆成背景、行动和结果，整理成更适合投递的简历表达。",
    href: "/start?entry=build"
  }
];

export function CompetitionHeroSection() {
  return (
    <section className="relative overflow-hidden bg-paper px-5 py-14 md:min-h-[calc(100vh-64px)] md:py-24">
      <div className="pointer-events-none absolute left-[8%] top-[52%] hidden h-px w-[76%] bg-gradient-to-r from-transparent via-ink/10 to-transparent md:block" />

      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-[940px] pt-3 md:pt-8">
          <p className="inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-card">赛途 Campus</p>
          <h1 className="mt-7 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] text-ink md:text-6xl">
            把大学竞赛信息、备赛资料和简历辅助，放在一个清晰入口
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            按赛道查找竞赛，按阶段获取资料。适合大学生找比赛、准备作品、写策划书、做答辩，并把竞赛经历沉淀为简历素材。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/competitions">查看竞赛信息</ButtonLink>
            <ButtonLink href="/resources" variant="outline">
              找竞赛资源
            </ButtonLink>
          </div>
          <Link
            className="mt-6 inline-flex text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold-dark"
            href="/start?entry=build"
          >
            用 AI 整理竞赛经历
          </Link>
        </div>

        <div className="mt-16 grid gap-5 md:mt-24 md:grid-cols-3">
          {entryCards.map((card) => (
            <Link
              className="group rounded-card border border-ink/10 bg-card p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_58px_rgba(17,19,15,0.14)]"
              data-testid="home-entry-card"
              href={card.href}
              key={card.title}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-card">{card.eyebrow}</span>
                <span className="h-2 w-2 rounded-full bg-gold transition group-hover:scale-125" />
              </div>
              <h2 className="mt-6 font-serif text-2xl font-semibold text-ink">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{card.description}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-ink transition group-hover:text-gold-dark">
                进入模块 →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
