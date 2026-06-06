import { site } from "./site";
import type { ResumeEntryType } from "@/types/start";

export const startContent = {
  eyebrow: "开始生成简历",
  title: "先选一条最省力的路径",
  description: "先告诉我们你现在有没有旧简历、处在什么阶段、想投什么方向，后续进入诊断或编辑器。",
  steps: [
    { id: "entry", label: "第 1 步", title: "你现在从哪里开始？" },
    { id: "stage", label: "第 2 步", title: "你现在属于哪种求职状态？" },
    { id: "job", label: "第 3 步", title: "这份简历主要投什么方向？" }
  ],
  entryChoices: [
    {
      id: "check",
      label: site.primaryCTA,
      shortLabel: "我有旧简历",
      description: "适合已经有一版简历，想先知道问题和修改优先级。",
      nextRoute: "/check"
    },
    {
      id: "build",
      label: site.secondaryCTA,
      shortLabel: "我没有简历",
      description: "适合第一次写简历，先按模块整理课程、项目和校园经历。",
      nextRoute: "/builder"
    }
  ] satisfies Array<{
    id: ResumeEntryType;
    label: string;
    shortLabel: string;
    description: string;
    nextRoute: "/check" | "/builder";
  }>,
  privacy: {
    title: "开始前的隐私边界",
    items: [
      { label: "不公开", description: "你的简历草稿不会展示在公开页面。" },
      { label: "不虚构", description: "AI 只基于你提供的信息给建议，不应编造经历。" },
      { label: "本地草稿", description: "编辑内容保存在当前浏览器，可随时继续修改。" },
      { label: "直接导出", description: "完成后选择模板并下载 PDF，不需要注册或登录。" }
    ]
  },
  actions: {
    back: "上一步",
    next: "下一步",
    check: "开始诊断简历",
    build: "开始生成简历"
  }
} as const;
