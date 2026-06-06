import type { DiagnosisSuggestion } from "@/types/diagnosis";

export function SuggestionList({ suggestions }: { suggestions: DiagnosisSuggestion[] }) {
  return (
    <section className="rounded-card border border-slate-200 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-bold text-slate-950">修改建议</h2>
      <div className="mt-4 grid gap-3">
        {suggestions.map((suggestion, index) => (
          <article className="flex gap-3 rounded-2xl bg-slate-50 p-4" key={suggestion.id}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">{index + 1}</span>
            <div>
              <h3 className="font-semibold text-slate-950">{suggestion.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{suggestion.action}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
