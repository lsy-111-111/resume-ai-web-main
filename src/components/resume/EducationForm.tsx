"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createEducationItem } from "@/lib/resume/create-empty-resume";
import type { EducationItem } from "@/types/resume";

type EducationFormProps = {
  education: EducationItem[];
  onChange: (education: EducationItem[]) => void;
};

export function EducationForm({ education, onChange }: EducationFormProps) {
  function updateItem(id: string, field: keyof EducationItem, value: string) {
    onChange(education.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  function removeItem(id: string) {
    onChange(education.filter((item) => item.id !== id));
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-950">教育经历</h2>
          <p className="mt-1 text-sm text-slate-500">课程、绩点、荣誉都可以放在亮点里，暂时没有可以留空。</p>
        </div>
        <Button onClick={() => onChange([...education, createEducationItem()])} variant="outline">
          添加教育
        </Button>
      </div>

      {education.length === 0 ? (
        <div className="rounded-card border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">还没有教育经历。可以先跳过，后续再补。</div>
      ) : null}

      {education.map((item, index) => (
        <div className="rounded-card border border-slate-200 bg-white p-4" key={item.id}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-slate-950">教育经历 {index + 1}</h3>
            <Button onClick={() => removeItem(item.id)} variant="ghost">
              删除
            </Button>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              学校
              <Input onChange={(event) => updateItem(item.id, "school", event.target.value)} value={item.school} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              专业
              <Input onChange={(event) => updateItem(item.id, "major", event.target.value)} value={item.major} />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-700">
              学历
              <Input onChange={(event) => updateItem(item.id, "degree", event.target.value)} value={item.degree} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                开始
                <Input onChange={(event) => updateItem(item.id, "startDate", event.target.value)} placeholder="2023.09" value={item.startDate} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                结束
                <Input onChange={(event) => updateItem(item.id, "endDate", event.target.value)} placeholder="2027.06" value={item.endDate} />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
              课程 / 荣誉 / 亮点
              <Textarea onChange={(event) => updateItem(item.id, "highlights", event.target.value)} value={item.highlights} />
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}
