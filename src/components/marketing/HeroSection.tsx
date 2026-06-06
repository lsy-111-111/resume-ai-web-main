import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { homeContent } from "@/content/home";

function ResultCard() {
  const preview = homeContent.resultPreview;

  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-brand-700">诊断预览</p>
          <p className="mt-1 text-lg font-semibold text-slate-950">产品实习简历</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-2xl font-bold text-brand-700">
          82
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        {preview.metrics.map((metric) => (
          <div className="rounded-card bg-slate-50 p-3" key={metric.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{metric.label}</span>
              <span className="font-semibold text-slate-950">{metric.value}/100</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200">
              <div className="h-2 rounded-full bg-brand-500" style={{ width: `${metric.value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-card border border-mint-500/20 bg-mint-50 p-4">
        <p className="text-sm font-semibold text-slate-950">优先修改</p>
        <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-600">
          {preview.issues.slice(0, 3).map((issue) => (
            <li key={issue}>• {issue}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HeroSection() {
  const hero = homeContent.hero;

  return (
    <section className="overflow-hidden bg-[linear-gradient(180deg,#F8FAFC_0%,#FFFFFF_100%)] px-5 py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge>大学生 AI 简历诊断 / 生成工具</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">{hero.description}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={hero.primaryCTA.href}>{hero.primaryCTA.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCTA.href} variant="outline">
              {hero.secondaryCTA.label}
            </ButtonLink>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-500">
            {hero.trustItems.map((item) => (
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <ResultCard />
      </div>
    </section>
  );
}
