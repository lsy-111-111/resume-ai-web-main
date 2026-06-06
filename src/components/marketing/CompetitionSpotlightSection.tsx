import { CompetitionCard } from "@/components/competitions/CompetitionCard";
import { ButtonLink } from "@/components/ui/Button";
import { featuredCompetitions } from "@/content/competitions";
import { Section } from "@/components/layout/Section";

export function CompetitionSpotlightSection() {
  return (
    <Section className="bg-paper pt-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-gold-dark">竞赛情报板</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">先看一批真实赛事入口</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
            首页展示部分代表赛事，完整 14 条赛事信息放在竞赛信息库中，并保留官方来源链接。
          </p>
        </div>
        <ButtonLink href="/competitions" variant="outline">
          查看全部赛事
        </ButtonLink>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredCompetitions.slice(0, 6).map((competition) => (
          <CompetitionCard competition={competition} key={competition.id} />
        ))}
      </div>
    </Section>
  );
}
