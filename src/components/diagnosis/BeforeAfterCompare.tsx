import type { RewriteExample } from "@/types/diagnosis";

export function BeforeAfterCompare({ examples }: { examples: RewriteExample[] }) {
  return (
    <section className="rounded-card border border-slate-200 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-bold text-slate-950">改写前后对比</h2>
      <div className="mt-4 grid gap-4">
        {examples.map((example) => (
          <article className="grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-2" key={example.id}>
            <div>
              <p className="text-xs font-semibold text-slate-500">改写前</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{example.before}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-700">改写后</p>
              <p className="mt-2 text-sm leading-6 text-slate-900">{example.after}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {example.notes.map((note) => (
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600" key={note}>
                    {note}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
