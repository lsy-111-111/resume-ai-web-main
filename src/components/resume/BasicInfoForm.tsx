"use client";

import { Input } from "@/components/ui/Input";
import type { Resume, ResumeBasicInfo, ResumeTarget } from "@/types/resume";

type BasicInfoFormProps = {
  resume: Resume;
  onBasicInfoChange: (basicInfo: ResumeBasicInfo) => void;
  onTargetChange: (target: ResumeTarget) => void;
};

export function BasicInfoForm({ resume, onBasicInfoChange, onTargetChange }: BasicInfoFormProps) {
  function updateBasicInfo(field: keyof ResumeBasicInfo, value: string) {
    onBasicInfoChange({ ...resume.basicInfo, [field]: value });
  }

  function updateTarget(field: keyof ResumeTarget, value: string) {
    if (field === "keywords") {
      onTargetChange({ ...resume.target, keywords: value.split(/[、,\n]/).map((item) => item.trim()).filter(Boolean) });
      return;
    }

    onTargetChange({ ...resume.target, [field]: value });
  }

  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-lg font-bold text-slate-950">基础信息</h2>
        <p className="mt-1 text-sm text-slate-500">先填最必要的信息，暂时没有的字段可以跳过。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          姓名
          <Input onChange={(event) => updateBasicInfo("name", event.target.value)} placeholder="例如：李同学" value={resume.basicInfo.name} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          手机
          <Input onChange={(event) => updateBasicInfo("phone", event.target.value)} placeholder="用于简历展示，可暂不填写" value={resume.basicInfo.phone} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          邮箱
          <Input onChange={(event) => updateBasicInfo("email", event.target.value)} placeholder="example@email.com" value={resume.basicInfo.email} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          所在城市
          <Input onChange={(event) => updateBasicInfo("location", event.target.value)} placeholder="例如：上海" value={resume.basicInfo.location} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          学校
          <Input onChange={(event) => updateBasicInfo("school", event.target.value)} placeholder="例如：某某大学" value={resume.basicInfo.school} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          专业
          <Input onChange={(event) => updateBasicInfo("major", event.target.value)} placeholder="例如：计算机科学与技术" value={resume.basicInfo.major} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          学历
          <Input onChange={(event) => updateBasicInfo("degree", event.target.value)} placeholder="学历或学位" value={resume.basicInfo.degree} />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          毕业时间
          <Input onChange={(event) => updateBasicInfo("graduationDate", event.target.value)} placeholder="例如：2027.06" value={resume.basicInfo.graduationDate} />
        </label>
      </div>

      <div className="rounded-card border border-slate-200 bg-slate-50 p-4">
        <h3 className="text-base font-bold text-slate-950">求职目标</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            目标岗位
            <Input onChange={(event) => updateTarget("jobTitle", event.target.value)} placeholder="例如：产品实习生" value={resume.target.jobTitle} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            求职阶段
            <Input onChange={(event) => updateTarget("stage", event.target.value)} placeholder="例如：找实习 / 校招" value={resume.target.stage} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            行业方向
            <Input onChange={(event) => updateTarget("industry", event.target.value)} placeholder="例如：互联网 / 金融" value={resume.target.industry} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            目标城市
            <Input onChange={(event) => updateTarget("city", event.target.value)} placeholder="例如：北京 / 上海 / 深圳" value={resume.target.city} />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
            岗位关键词
            <Input
              onChange={(event) => updateTarget("keywords", event.target.value)}
              placeholder="用顿号或逗号分隔，例如：需求分析、用户研究、数据复盘"
              value={resume.target.keywords.join("、")}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
