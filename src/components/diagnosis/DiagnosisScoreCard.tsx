import type { DiagnosisScores } from "@/types/diagnosis";

const scoreItems = [
  { key: "completeness", label: "完整度" },
  { key: "expression", label: "表达质量" },
  { key: "jobMatch", label: "岗位匹配度" }
] as const;

type DiagnosisScoreCardProps = {
  scores: DiagnosisScores;
  model?: string;
};

function getModelDisplayName(model?: string) {
  if (!model) {
    return "AI";
  }

  return model.toLowerCase() === "deepseek-v4-pro" ? "文远模型" : model;
}

export function DiagnosisScoreCard({ scores, model }: DiagnosisScoreCardProps) {
  const modelDisplayName = getModelDisplayName(model);

  return (
    <section className="rounded-card border border-brand-100 bg-white p-5 shadow-soft" data-testid="diagnosis-score-card">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand-700">{modelDisplayName} 诊断结果</p>
          <h2 className="mt-2 text-4xl font-bold text-slate-950">{scores.overall} 分</h2>
          <p className="mt-2 text-sm text-slate-500">分数来自本次流式诊断，同步参考下方诊断报告。</p>
        </div>
        <div className="grid flex-1 gap-3 md:max-w-md">
          {scoreItems.map((item) => {
            const score = scores[item.key];

            return (
              <div key={item.key}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{item.label}</span>
                  <span className="text-slate-500">{score}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-brand-600" style={{ width: `${score}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
