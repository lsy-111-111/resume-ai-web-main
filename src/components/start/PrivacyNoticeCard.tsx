import { startContent } from "@/content/start";

export function PrivacyNoticeCard() {
  return (
    <aside className="rounded-card border border-mint-100 bg-mint-50 p-5">
      <h2 className="text-base font-semibold text-slate-950">{startContent.privacy.title}</h2>
      <div className="mt-4 grid gap-3">
        {startContent.privacy.items.map((item) => (
          <div className="rounded-2xl bg-white/80 p-3" key={item.label}>
            <p className="text-sm font-semibold text-slate-900">{item.label}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
