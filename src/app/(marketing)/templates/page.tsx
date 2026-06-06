import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { TemplateChooser } from "@/components/templates/TemplateChooser";
import { seo } from "@/content/seo";
import { templatesPage } from "@/content/templates";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata(seo.pages.templates);

export default function TemplatesPage() {
  return (
    <main className="bg-slate-50">
      <Section className="pb-24 pt-8 md:pt-14">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold text-brand-700">{templatesPage.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 md:text-5xl">{templatesPage.title}</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">{templatesPage.description}</p>
        </div>

        <TemplateChooser />
      </Section>
    </main>
  );
}
