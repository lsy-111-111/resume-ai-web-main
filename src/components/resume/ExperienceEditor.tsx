"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { createExperienceItem } from "@/lib/resume/create-empty-resume";
import type { ExperienceItem, ResumeSectionType } from "@/types/resume";

const labels: Record<ResumeSectionType, { title: string; empty: string; organization: string; role: string }> = {
  internships: {
    title: "实习经历",
    empty: "如果暂时没有实习经历，可以先跳过，不需要编造。",
    organization: "公司 / 机构",
    role: "岗位"
  },
  projects: {
    title: "项目经历",
    empty: "课程项目、比赛项目、个人项目都可以先写在这里。",
    organization: "项目名称",
    role: "角色"
  },
  campusExperiences: {
    title: "校园经历",
    empty: "社团、学生会、志愿活动、竞赛组织都可以写在这里。",
    organization: "组织 / 活动",
    role: "职责"
  }
};

type ExperienceEditorProps = {
  section: ResumeSectionType;
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
};

export function ExperienceEditor({ section, items, onChange }: ExperienceEditorProps) {
  const copy = labels[section];

  function updateItem(id: string, field: keyof ExperienceItem, value: string) {
    onChange(items.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  function removeItem(id: string) {
    onChange(items.filter((item) => item.id !== id));
  }

  return (
    <div className="rounded-card border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-950">{copy.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{copy.empty}</p>
        </div>
        <Button onClick={() => onChange([...items, createExperienceItem()])} variant="outline">
          添加
        </Button>
      </div>

      <div className="mt-4 grid gap-4">
        {items.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">本模块可跳过。</div> : null}

        {items.map((item, index) => (
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4" key={item.id}>
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold text-slate-900">{copy.title} {index + 1}</p>
              <Button onClick={() => removeItem(item.id)} variant="ghost">
                删除
              </Button>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                {copy.organization}
                <Input onChange={(event) => updateItem(item.id, "organization", event.target.value)} value={item.organization} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                {copy.role}
                <Input onChange={(event) => updateItem(item.id, "title", event.target.value)} value={item.title} />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  开始
                  <Input onChange={(event) => updateItem(item.id, "startDate", event.target.value)} placeholder="2024.03" value={item.startDate} />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  结束
                  <Input onChange={(event) => updateItem(item.id, "endDate", event.target.value)} placeholder="2024.06" value={item.endDate} />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
                做了什么
                <Textarea onChange={(event) => updateItem(item.id, "description", event.target.value)} value={item.description} />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
                结果 / 收获
                <Textarea onChange={(event) => updateItem(item.id, "result", event.target.value)} value={item.result} />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
