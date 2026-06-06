import type { Metadata } from "next";
import { ExportShell } from "@/components/export/ExportShell";
import { Section } from "@/components/layout/Section";
import { exportPage } from "@/content/export";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: exportPage.title,
  description: exportPage.description,
  path: "/export",
  index: false
});

export default function ExportPage() {
  return (
    <main className="bg-slate-50">
      <Section className="pb-28 pt-8 md:pb-24 md:pt-12">
        <div className="mb-6 max-w-3xl">
          <p className="text-sm font-semibold text-brand-700">{exportPage.eyebrow}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950 md:text-4xl">{exportPage.title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">{exportPage.description}</p>
        </div>

        <ExportShell />
      </Section>
    </main>
  );
}
