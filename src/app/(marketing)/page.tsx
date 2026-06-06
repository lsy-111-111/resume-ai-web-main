import { CompetitionHeroSection } from "@/components/marketing/CompetitionHeroSection";
import { seo } from "@/content/seo";
import { createMetadata } from "@/lib/seo/metadata";
import { createWebsiteJsonLd } from "@/lib/seo/structured-data";

export const metadata = createMetadata(seo.pages.home);

export default function HomePage() {
  return (
    <main className="pb-20 md:pb-0">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createWebsiteJsonLd())
        }}
        type="application/ld+json"
      />
      <CompetitionHeroSection />
    </main>
  );
}
