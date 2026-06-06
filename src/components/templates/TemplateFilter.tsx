"use client";

import { templateFilters, type ResumeTemplateCategory } from "@/content/templates";
import { cn } from "@/lib/utils";

type TemplateFilterId = "all" | ResumeTemplateCategory;

type TemplateFilterProps = {
  activeFilter: TemplateFilterId;
  onFilterChange: (filter: TemplateFilterId) => void;
};

export function TemplateFilter({ activeFilter, onFilterChange }: TemplateFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="模板分类">
      {templateFilters.map((filter) => (
        <button
          aria-selected={activeFilter === filter.id}
          className={cn(
            "min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition",
            activeFilter === filter.id
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
          )}
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          role="tab"
          type="button"
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export type { TemplateFilterId };
