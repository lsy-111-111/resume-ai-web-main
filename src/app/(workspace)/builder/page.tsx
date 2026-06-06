import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { ResumeBuilderShell } from "@/components/resume/ResumeBuilderShell";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "简历编辑器",
  description: "按步骤填写基础信息、教育经历、项目经历、校园经历和技能证书，并实时预览简历草稿。",
  path: "/builder",
  index: false
});

export default function BuilderPage() {
  return (
    <main className="bg-slate-50">
      <Section className="pb-28 pt-8 md:pb-24 md:pt-12">
        <ResumeBuilderShell />
      </Section>
    </main>
  );
}
