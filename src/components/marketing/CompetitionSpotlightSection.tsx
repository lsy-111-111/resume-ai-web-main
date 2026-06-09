"use client";

import { useCallback, useMemo, useState } from "react";
import { CompetitionCard } from "@/components/competitions/CompetitionCard";
import { CompetitionDetailModal } from "@/components/competitions/CompetitionDetailModal";
import { ButtonLink } from "@/components/ui/Button";
import { featuredCompetitions } from "@/content/competitions";
import { Section } from "@/components/layout/Section";
import { trackEvent } from "@/lib/analytics/track";

const spotlightCompetitions = featuredCompetitions.slice(0, 6);

export function CompetitionSpotlightSection() {
  const [selectedCompetitionId, setSelectedCompetitionId] = useState<string | null>(null);

  const selectedCompetition = useMemo(
    () => spotlightCompetitions.find((competition) => competition.id === selectedCompetitionId) ?? null,
    [selectedCompetitionId]
  );

  const openCompetition = useCallback((competitionId: string) => {
    setSelectedCompetitionId(competitionId);
    trackEvent("competition_detail_open", { competitionId });
  }, []);

  const closeCompetition = useCallback(() => {
    setSelectedCompetitionId(null);
  }, []);

  const trackSourceClick = useCallback((competitionId: string) => {
    trackEvent("competition_source_click", { competitionId });
  }, []);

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
      <div className="mx-auto grid max-w-4xl gap-6">
        {spotlightCompetitions.map((competition, index) => (
          <CompetitionCard
            competition={competition}
            imagePriority={index === 0}
            key={competition.id}
            onOpen={openCompetition}
            onSourceClick={trackSourceClick}
          />
        ))}
      </div>
      <CompetitionDetailModal
        competition={selectedCompetition}
        onClose={closeCompetition}
        onSourceClick={trackSourceClick}
      />
    </Section>
  );
}
