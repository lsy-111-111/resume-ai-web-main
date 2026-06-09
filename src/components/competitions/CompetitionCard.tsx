import Image from "next/image";
import type { Competition } from "@/content/competitions";
import { Badge } from "@/components/ui/Badge";

type CompetitionCardProps = {
  competition: Competition;
  imagePriority?: boolean;
  onOpen: (competitionId: string) => void;
  onSourceClick: (competitionId: string) => void;
};

export function CompetitionCard({ competition, imagePriority = false, onOpen, onSourceClick }: CompetitionCardProps) {
  const titleId = `competition-title-${competition.id}`;
  const summaryId = `competition-summary-${competition.id}`;

  return (
    <article
      className="group relative overflow-hidden rounded-card border border-ink/15 bg-card shadow-soft transition hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-lg"
      data-testid="competition-card"
    >
      <button
        aria-label={`查看竞赛详情：${competition.name}`}
        aria-describedby={summaryId}
        className="absolute inset-0 z-10 rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        onClick={() => onOpen(competition.id)}
        type="button"
      />
      <div className="pointer-events-none relative aspect-[16/8] w-full overflow-hidden bg-sand md:aspect-[16/7]">
        <Image
          alt={competition.coverImage.alt}
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          data-testid="competition-cover-image"
          fill
          priority={imagePriority}
          sizes="(min-width: 768px) 896px, calc(100vw - 32px)"
          src={competition.coverImage.src}
        />
      </div>
      <div className="pointer-events-none flex flex-1 flex-col p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <Badge>{competition.category}</Badge>
          <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70">官方来源</span>
        </div>
        <h2 className="mt-5 text-2xl font-semibold leading-snug text-ink md:text-3xl" id={titleId}>
          {competition.name}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground md:text-base md:leading-8" id={summaryId}>
          {competition.summary}
        </p>
        <span className="mt-5 text-sm font-semibold text-gold-dark">点击查看详情</span>
      </div>
      <a
        aria-label={`打开官方链接：${competition.name}`}
        className="relative z-20 mx-5 mb-5 inline-flex w-fit text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:mx-7 md:mb-7"
        href={competition.sourceUrl}
        onClick={() => onSourceClick(competition.id)}
        rel="noopener noreferrer"
        target="_blank"
      >
        查看官方链接
      </a>
    </article>
  );
}
