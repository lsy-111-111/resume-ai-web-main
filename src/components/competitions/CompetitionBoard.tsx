"use client";

import { useCallback, useMemo, useState } from "react";
import { CompetitionCard } from "@/components/competitions/CompetitionCard";
import { CompetitionDetailModal } from "@/components/competitions/CompetitionDetailModal";
import { competitions } from "@/content/competitions";
import { trackEvent } from "@/lib/analytics/track";

export function CompetitionBoard() {
  const [selectedCompetitionId, setSelectedCompetitionId] = useState<string | null>(null);

  const selectedCompetition = useMemo(
    () => competitions.find((competition) => competition.id === selectedCompetitionId) ?? null,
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
    <section className="mt-10 md:mt-12">
      <div className="mx-auto grid max-w-4xl gap-6">
        {competitions.map((competition, index) => (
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
    </section>
  );
}
