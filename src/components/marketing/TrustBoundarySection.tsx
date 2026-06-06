import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";

const trustItems = [
  "赛事信息以官方链接为准：报名时间、赛程节点、参赛资格和提交要求需要回到官方页面核验。",
  "备赛资料仅用于学习参考：模板、案例和清单帮助你组织材料，不代表主办方或评审结论。",
  "AI 简历建议不应编造经历：获奖、排名、证书、数据和项目结果必须由你确认真实后再使用。",
  "本地简历草稿仍按隐私政策处理：草稿只用于编辑、预览和导出，AI 调用边界保持透明。"
];

export function TrustBoundarySection() {
  return (
    <Section className="bg-card">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold text-gold-dark">信任与边界</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">信息要核验，经历要真实</h2>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {trustItems.map((item) => (
          <Card key={item}>
            <p className="text-sm leading-7 text-muted-foreground">{item}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
