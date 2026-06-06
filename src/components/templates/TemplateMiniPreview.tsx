import type { CSSProperties } from "react";
import type { ResumeTemplate } from "@/content/templates";

type TemplateMiniPreviewProps = {
  template: ResumeTemplate;
};

export function TemplateMiniPreview({ template }: TemplateMiniPreviewProps) {
  const style = {
    "--template-accent": template.accent,
    "--template-soft": template.softAccent
  } as CSSProperties;
  const compactRows = template.density === "compact" ? [0, 1, 2, 3] : [0, 1, 2];
  const paperClass = "h-full rounded-md border border-slate-100 bg-white p-3";

  return (
    <div className="aspect-[4/5] overflow-hidden rounded-lg border border-slate-200 bg-white p-4 shadow-inner" style={style}>
      {template.layout === "top-band" ? (
        <div className={paperClass}>
          <div className="rounded-md bg-[var(--template-accent)] p-3">
            <div className="h-3 w-24 rounded-full bg-white/90" />
            <div className="mt-2 h-1.5 w-36 rounded-full bg-white/55" />
          </div>
          <PreviewRows rows={compactRows} />
        </div>
      ) : null}

      {template.layout === "left-rail" ? (
        <div className="grid h-full grid-cols-[0.36fr_0.64fr] overflow-hidden rounded-md border border-slate-100 bg-white">
          <div className="bg-[var(--template-soft)] p-3">
            <div className="h-4 w-16 rounded-full bg-[var(--template-accent)]" />
            <div className="mt-5 grid gap-2">
              {[0, 1, 2, 3].map((row) => (
                <span className="h-1.5 rounded-full bg-slate-400/70" key={row} />
              ))}
            </div>
          </div>
          <div className="p-3">
            <PreviewRows rows={compactRows} />
          </div>
        </div>
      ) : null}

      {template.layout === "two-column" ? (
        <div className={paperClass}>
          <div className="h-4 w-28 rounded-full bg-[var(--template-accent)]" />
          <div className="mt-4 grid grid-cols-[0.58fr_0.42fr] gap-3">
            <div>
              <PreviewRows rows={[0, 1, 2]} />
            </div>
            <div className="rounded bg-[var(--template-soft)] p-2">
              <PreviewRows rows={[0, 1]} />
              <div className="mt-3 flex flex-wrap gap-1">
                {[0, 1, 2, 3].map((item) => (
                  <span className="h-3 w-8 rounded-full bg-white ring-1 ring-slate-200" key={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {template.layout === "timeline" ? (
        <div className={paperClass}>
          <div className="h-4 w-24 rounded-full bg-[var(--template-accent)]" />
          <div className="mt-4 space-y-3 border-l-2 border-[var(--template-accent)] pl-3">
            {compactRows.map((row) => (
              <div key={row}>
                <div className="h-2 w-20 rounded-full bg-[var(--template-accent)]" />
                <div className="mt-2 h-2 rounded-full bg-slate-300" />
                <div className="mt-1.5 h-2 w-4/5 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {template.layout === "boxed" || template.layout === "centered" ? (
        <div className={paperClass}>
          <div className={template.layout === "boxed" ? "rounded-md border border-[var(--template-accent)] p-2 text-center" : "text-center"}>
            <div className="mx-auto h-4 w-28 rounded-full bg-[var(--template-accent)]" />
            <div className="mx-auto mt-3 h-2 w-40 rounded-full bg-slate-300" />
            <div className="mx-auto mt-2 h-2 w-32 rounded-full bg-slate-200" />
          </div>
          <PreviewRows rows={compactRows} />
        </div>
      ) : null}
    </div>
  );
}

function PreviewRows({ rows }: { rows: number[] }) {
  return (
    <div className="mt-5 space-y-3">
      {rows.map((row) => (
        <div key={row}>
          <div className="h-2 w-20 rounded-full bg-[var(--template-accent)]" />
          <div className="mt-2 grid gap-1.5">
            <div className="h-2 rounded-full bg-slate-300" />
            <div className="h-2 w-11/12 rounded-full bg-slate-200" />
            <div className="h-2 w-4/5 rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
