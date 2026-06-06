import { Section } from "@/components/layout/Section";
import { resourceStages } from "@/content/resources";

export function CompetitionWorkflowSection() {
  return (
    <Section className="bg-paper">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-gold-dark">按备赛阶段使用</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">一场比赛，不止是一个报名链接</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          从找比赛、读赛制、准备材料到赛后复盘，把每个阶段都沉淀为可继续使用的能力和作品证据。
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {resourceStages.slice(0, 5).map((stage, index) => (
          <article className="rounded-card border border-ink/15 bg-card p-5 shadow-soft" key={stage.id}>
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-card">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 text-lg font-semibold text-ink">{stage.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{stage.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
