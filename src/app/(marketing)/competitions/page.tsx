import type { Metadata } from "next";
import { CompetitionBoard } from "@/components/competitions/CompetitionBoard";
import { CompetitionPageHero } from "@/components/competitions/CompetitionPageHero";
import { Section } from "@/components/layout/Section";
import { seo } from "@/content/seo";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata(seo.pages.competitions);

export default function CompetitionsPage() {
  return (
    <main className="bg-paper pb-20 md:pb-0">
      <Section className="pb-14 pt-8 md:pt-12">
        <CompetitionPageHero />
        <CompetitionBoard />
      </Section>
    </main>
  );
}
