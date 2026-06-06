import { Suspense } from "react";
import type { Metadata } from "next";
import { StartWizard } from "@/components/start/StartWizard";
import { Section } from "@/components/layout/Section";
import { startContent } from "@/content/start";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "开始生成简历",
  description: "选择有旧简历或从零生成，进入大学生 AI 简历诊断和生成流程。",
  path: "/start",
  index: false
});

export default function StartPage() {
  return (
    <main className="bg-slate-50">
      <Section className="pb-28 pt-10 md:pb-24 md:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-brand-700">{startContent.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 md:text-5xl">{startContent.title}</h1>
          <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{startContent.description}</p>
        </div>

        <Suspense fallback={<div className="mt-10 rounded-card border border-slate-200 bg-white p-6 text-sm text-slate-500">正在准备开始流程...</div>}>
          <StartWizard />
        </Suspense>
      </Section>
    </main>
  );
}
