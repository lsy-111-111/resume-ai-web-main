import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { PasteResumeForm } from "@/components/diagnosis/PasteResumeForm";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = createMetadata({
  title: "简历诊断",
  description: "上传旧简历文件，查看完整度、表达质量、岗位匹配度、问题清单和修改建议。",
  path: "/check",
  index: false
});

export default function CheckPage() {
  return (
    <main className="bg-slate-50">
      <Section className="pb-24 pt-8 md:pt-12">
        <PasteResumeForm />
      </Section>
    </main>
  );
}
