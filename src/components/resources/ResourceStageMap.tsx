import { recommendedResources, resourceStages } from "@/content/resources";

export function ResourceStageMap() {
  return (
    <section className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-card border border-ink/15 bg-sand p-6">
        <p className="text-sm font-semibold text-gold-dark">备赛阶段</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">从选题到复盘</h2>
        <div className="mt-6 grid gap-4">
          {resourceStages.map((stage, index) => (
            <div className="grid grid-cols-[44px_1fr] gap-4" key={stage.id}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-semibold text-card">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-semibold text-ink">{stage.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink/70">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-card border border-ink/15 bg-card p-6">
        <p className="text-sm font-semibold text-gold-dark">推荐资源</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ink">先准备这些基础材料</h2>
        <div className="mt-6 grid gap-4">
          {recommendedResources.map((resource) => (
            <article className="rounded-2xl border border-ink/10 bg-paper p-4" key={resource.title}>
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-card">{resource.tag}</span>
              <h3 className="mt-4 font-semibold text-ink">{resource.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{resource.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
