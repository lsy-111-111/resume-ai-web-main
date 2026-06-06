import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { resourceCategories } from "@/content/resources";

export function ResourceGatewaySection() {
  return (
    <Section className="bg-sand">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold text-gold-dark">竞赛资源地图</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink md:text-4xl">
            从看到比赛，到准备材料
          </h2>
          <p className="mt-4 text-sm leading-7 text-ink/70">
            资源页按材料类型和备赛阶段组织，不把学生丢进一长串文章列表，而是帮助你判断现在该找哪类资料。
          </p>
          <ButtonLink className="mt-6" href="/resources">
            找竞赛资源
          </ButtonLink>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {resourceCategories.map((category) => (
            <div className="rounded-card border border-ink/15 bg-card p-5 shadow-soft" key={category.id}>
              <p className="text-sm font-semibold text-ink">{category.title}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
