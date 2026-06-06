import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { featuredCompetitions } from "@/content/competitions";

const entryCards = [
  {
    title: "竞赛信息",
    description: "按赛道浏览适合大学生关注的赛事入口。",
    href: "/competitions"
  },
  {
    title: "竞赛资源",
    description: "按备赛阶段查找策划书、PPT、案例和工具。",
    href: "/resources"
  },
  {
    title: "AI 简历辅助",
    description: "把竞赛经历整理成可投递的简历表达。",
    href: "/start?entry=build"
  }
];

export function CompetitionHeroSection() {
  return (
    <section className="overflow-hidden bg-paper px-5 py-10 md:min-h-[calc(100vh-64px)] md:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <p className="inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-card">赛途 Campus</p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl font-semibold leading-[1.02] text-ink md:text-6xl">
            把大学竞赛信息、备赛资料和简历辅助，放在一个清晰入口
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            按赛道查找竞赛，按阶段获取资料。适合大学生找比赛、准备作品、写策划书、做答辩，并把竞赛经历沉淀为简历素材。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/competitions">查看竞赛信息</ButtonLink>
            <ButtonLink href="/resources" variant="outline">
              找竞赛资源
            </ButtonLink>
          </div>
          <Link
            className="mt-5 inline-flex text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold-dark"
            href="/start?entry=build"
          >
            用 AI 整理竞赛经历
          </Link>
        </div>

        <div className="rounded-[30px] bg-ink p-5 text-card shadow-soft md:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-gold">竞赛情报板</p>
              <p className="mt-1 text-xs text-card/60">精选赛事入口与资料准备提醒</p>
            </div>
            <span className="rounded-full border border-card/15 px-3 py-1 text-xs font-semibold text-card/80">P0</span>
          </div>
          <div className="mt-6 grid gap-3">
            {featuredCompetitions.slice(0, 4).map((competition) => (
              <div className="rounded-2xl border border-card/10 bg-card/[0.07] p-4 transition hover:border-gold/50" key={competition.id}>
                <p className="text-xs font-semibold text-gold">{competition.category}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-card">{competition.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl gap-4 md:grid-cols-3">
        {entryCards.map((card) => (
          <Link
            className="rounded-card border border-ink/12 bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_22px_54px_rgba(17,19,15,0.12)]"
            href={card.href}
            key={card.title}
          >
            <h2 className="font-serif text-2xl font-semibold text-ink">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{card.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
