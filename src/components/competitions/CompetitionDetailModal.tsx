"use client";

import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import type { Competition } from "@/content/competitions";

type CompetitionDetailModalProps = {
  competition: Competition | null;
  onClose: () => void;
  onSourceClick: (competitionId: string) => void;
};

export function CompetitionDetailModal({ competition, onClose, onSourceClick }: CompetitionDetailModalProps) {
  useEffect(() => {
    if (!competition) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [competition, onClose]);

  if (!competition) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 px-4 py-0 backdrop-blur-sm md:items-center md:py-8"
      onClick={onClose}
    >
      <section
        aria-labelledby="competition-detail-title"
        aria-modal="true"
        className="max-h-[86vh] w-full max-w-5xl overflow-y-auto rounded-t-card border border-ink/10 bg-card p-5 shadow-soft md:rounded-card md:p-8"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-ink/20 md:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{competition.category}</Badge>
            <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70">官方来源</span>
          </div>
          <button
            aria-label="关闭竞赛详情"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-lg font-semibold text-ink transition hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <h2 className="mt-5 text-2xl font-semibold leading-snug text-ink md:text-3xl" id="competition-detail-title">
          {competition.name}
        </h2>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="divide-y divide-ink/10 rounded-field border border-ink/10 bg-paper/55">
            <DetailSection title="比赛介绍">{competition.detail.intro}</DetailSection>
            <DetailSection title="参加途径">{competition.detail.participationPath}</DetailSection>
            <DetailSection title="你能收获什么">{competition.detail.userValue}</DetailSection>
          </div>

          <aside className="rounded-field bg-paper p-5">
            <h3 className="text-base font-semibold text-ink">适合写进简历</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
              {competition.detail.resumeBullets.map((item) => (
                <li className="flex gap-2" key={item}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-field bg-card p-3 text-xs leading-5 text-muted-foreground">
              提醒：竞赛是否计入综测、推免、复试或奖学金，以所在学校和学院政策为准。
            </p>
            <div className="mt-5 grid gap-3">
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-button bg-ink px-5 py-3 text-center text-sm font-semibold text-card transition hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                href="/builder"
              >
                整理成简历经历
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-button border border-ink/15 px-5 py-3 text-center text-sm font-semibold text-ink transition hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                href={competition.sourceUrl}
                onClick={() => onSourceClick(competition.id)}
                rel="noopener noreferrer"
                target="_blank"
              >
                查看官方链接
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function DetailSection({ title, children }: { title: string; children: string }) {
  return (
    <section className="p-5">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{children}</p>
    </section>
  );
}
