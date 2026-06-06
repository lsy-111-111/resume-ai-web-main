import type { Competition } from "@/content/competitions";
import { Badge } from "@/components/ui/Badge";

type CompetitionCardProps = {
  competition: Competition;
};

export function CompetitionCard({ competition }: CompetitionCardProps) {
  return (
    <article className="flex min-h-[230px] flex-col rounded-card border border-ink/15 bg-card p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <Badge>{competition.category}</Badge>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70">官方来源</span>
      </div>
      <h2 className="mt-5 text-xl font-semibold leading-snug text-ink">{competition.name}</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{competition.summary}</p>
      <a
        aria-label={`打开官方链接：${competition.name}`}
        className="mt-auto inline-flex pt-5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold-dark"
        href={competition.sourceUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        查看官方链接
      </a>
    </article>
  );
}
