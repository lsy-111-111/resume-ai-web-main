import type { Metadata } from "next";
import { ResourceCategoryGrid } from "@/components/resources/ResourceCategoryGrid";
import { ResourcePageHero } from "@/components/resources/ResourcePageHero";
import { ResourceResumeHelper } from "@/components/resources/ResourceResumeHelper";
import { ResourceStageMap } from "@/components/resources/ResourceStageMap";
import { Section } from "@/components/layout/Section";
import { seo } from "@/content/seo";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata(seo.pages.resources);

export default function ResourcesPage() {
  return (
    <main className="bg-paper pb-20 md:pb-0">
      <Section className="pb-14 pt-8 md:pt-12">
        <ResourcePageHero />
        <ResourceCategoryGrid />
        <ResourceStageMap />
        <ResourceResumeHelper />
      </Section>
    </main>
  );
}
