import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { legalPages } from "@/content/legal";
import { seo } from "@/content/seo";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata(seo.pages.privacy);

export default function PrivacyPage() {
  const page = legalPages.privacy;

  return (
    <main className="bg-slate-50">
      <Section className="pb-24 pt-8 md:pt-14" narrow>
        <div className="mb-8">
          <p className="text-sm font-semibold text-brand-700">{page.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950 md:text-5xl">{page.title}</h1>
          <p className="mt-4 text-sm leading-6 text-slate-600 md:text-base">{page.description}</p>
          <p className="mt-3 text-xs text-slate-500">
            {page.updatedAtLabel}
            {page.updatedAt}
          </p>
        </div>

        <Card>
          <p className="rounded-lg border border-brand-100 bg-brand-50 p-4 text-sm leading-6 text-slate-700">{page.notice}</p>
          <div className="mt-8 grid gap-8">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold text-slate-950">{section.title}</h2>
                <div className="mt-3 grid gap-3">
                  {section.body.map((paragraph) => (
                    <p className="text-sm leading-7 text-slate-600" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Card>
      </Section>
    </main>
  );
}
