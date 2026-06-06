export type ResumeTemplateCategory = "recommended" | "conservative" | "tech" | "creative";

export type ResumeTemplateLayout = "centered" | "top-band" | "left-rail" | "two-column" | "timeline" | "boxed";

export type ResumeTemplateSectionKey = "education" | "projects" | "internships" | "campus" | "skills";

export const templateFilters: Array<{ id: "all" | ResumeTemplateCategory; label: string }> = [
  { id: "all", label: "全部模板" },
  { id: "recommended", label: "推荐首选" },
  { id: "conservative", label: "保守行业" },
  { id: "tech", label: "互联网与技术岗" },
  { id: "creative", label: "市场传媒设计岗" }
];

export const templatesPage = {
  eyebrow: "简历模板",
  title: "选择一套适合当前投递场景的学生简历模板",
  description: "12 套模板都复用同一份简历数据，只改变版式层级、模块顺序和视觉重点。先选择模板，再进入导出页下载 PDF 简历。",
  previewLabel: "预览模板",
  useLabel: "使用这个模板",
  closeLabel: "关闭",
  appliedLabel: "已选模板",
  emptyTitle: "还没有本地简历草稿",
  emptyDescription: "先填写基础信息和经历，再回来选择模板导出 PDF。",
  emptyCTA: "去填写简历",
  loadingText: "正在读取本地简历草稿"
};

export const resumeTemplates = [
  {
    id: "modern-campus",
    name: "现代校招型",
    scenario: "适合大学生校招、管培和综合类岗位",
    tags: ["推荐首选", "校招", "层级清晰"],
    category: "recommended",
    accent: "#2563eb",
    softAccent: "#dbeafe",
    layout: "centered",
    density: "standard",
    sectionOrder: ["education", "internships", "projects", "campus", "skills"],
    description: "横线层级现代但不过度装饰，适合大多数校招和实习投递。",
    layoutNote: "教育、实习和项目均衡展示，信息密度与审美比较稳。"
  },
  {
    id: "college-experience",
    name: "校园经历型",
    scenario: "适合大一到大四实习、校招和第一份正式工作",
    tags: ["推荐首选", "校园经历", "课程项目"],
    category: "recommended",
    accent: "#0ea5e9",
    softAccent: "#e0f2fe",
    layout: "boxed",
    density: "standard",
    sectionOrder: ["education", "projects", "campus", "internships", "skills"],
    description: "教育、课程、项目和校园经历优先，帮助学生把校内经历写成求职材料。",
    layoutNote: "适合实习不多但课程项目、社团或竞赛经历比较完整的学生。"
  },
  {
    id: "dense-two-column",
    name: "双栏高密度型",
    scenario: "适合已有项目或实习内容较多的学生",
    tags: ["推荐首选", "两栏", "内容较多"],
    category: "recommended",
    accent: "#b0892f",
    softAccent: "#fef3c7",
    layout: "two-column",
    density: "compact",
    sectionOrder: ["internships", "projects", "education", "campus", "skills"],
    description: "两栏空间利用率高，能在一页内容纳更多经历和技能信息。",
    layoutNote: "左侧突出经历，右侧收纳教育、技能和证书，适合内容较多的简历。"
  },
  {
    id: "general-balanced",
    name: "综合通用型",
    scenario: "适合综合类校招、国际化岗位和海投",
    tags: ["推荐首选", "通用", "深色标题"],
    category: "recommended",
    accent: "#0f172a",
    softAccent: "#e2e8f0",
    layout: "top-band",
    density: "standard",
    sectionOrder: ["education", "internships", "projects", "campus", "skills"],
    description: "深色顶部信息区快速建立层级，整体保持稳重和清晰。",
    layoutNote: "适合需要第一眼呈现姓名、目标岗位和联系方式的通用投递。"
  },
  {
    id: "ops-management",
    name: "运营管培型",
    scenario: "适合运营、行政、项目执行和管培类岗位",
    tags: ["推荐首选", "运营", "技能标签"],
    category: "recommended",
    accent: "#eab308",
    softAccent: "#fef9c3",
    layout: "boxed",
    density: "compact",
    sectionOrder: ["internships", "projects", "campus", "education", "skills"],
    description: "顶部信息区简洁，技能标签醒目，突出执行、协作和复盘能力。",
    layoutNote: "适合非技术岗位，强调目标、动作、结果和稳定输出。"
  },
  {
    id: "side-doc",
    name: "侧栏文档型",
    scenario: "适合需要快速修改、信息分组清楚的学生",
    tags: ["推荐首选", "侧栏", "快速修改"],
    category: "recommended",
    accent: "#7c3aed",
    softAccent: "#ede9fe",
    layout: "left-rail",
    density: "standard",
    sectionOrder: ["internships", "projects", "campus", "education", "skills"],
    description: "侧栏收纳联系方式、目标和技能，主栏集中展示经历。",
    layoutNote: "适合经常按不同岗位快速调整内容的学生。"
  },
  {
    id: "basic-conservative",
    name: "基础保守型",
    scenario: "适合跨行业海投、保守岗位和 ATS 友好场景",
    tags: ["保守行业", "单栏", "ATS 友好"],
    category: "conservative",
    accent: "#334155",
    softAccent: "#f1f5f9",
    layout: "centered",
    density: "compact",
    sectionOrder: ["education", "internships", "projects", "campus", "skills"],
    description: "单栏清晰、装饰少，降低机器解析和人工扫读风险。",
    layoutNote: "适合金融、咨询、国企、法律等更偏正式的投递场景。"
  },
  {
    id: "formal-traditional",
    name: "传统正式型",
    scenario: "适合金融、咨询、法律、国企和体制内方向",
    tags: ["保守行业", "正式", "稳健"],
    category: "conservative",
    accent: "#991b1b",
    softAccent: "#fee2e2",
    layout: "boxed",
    density: "compact",
    sectionOrder: ["education", "internships", "projects", "skills", "campus"],
    description: "正式稳健，版心规整，避免过多色块和视觉噪音。",
    layoutNote: "强调教育背景和经历可信度，适合审慎行业。"
  },
  {
    id: "minimal-tech",
    name: "极简科技型",
    scenario: "适合互联网、产品、运营和科技类岗位",
    tags: ["互联网", "极简", "留白"],
    category: "tech",
    accent: "#0891b2",
    softAccent: "#cffafe",
    layout: "left-rail",
    density: "airy",
    sectionOrder: ["projects", "internships", "education", "campus", "skills"],
    description: "留白充足、阅读负担低，突出岗位目标和项目经历。",
    layoutNote: "适合希望简历看起来干净、现代、不堆装饰的学生。"
  },
  {
    id: "tech-project",
    name: "技术项目型",
    scenario: "适合计算机、数据分析、算法和工程类学生",
    tags: ["技术岗", "项目", "技能栈"],
    category: "tech",
    accent: "#0f766e",
    softAccent: "#ccfbf1",
    layout: "timeline",
    density: "standard",
    sectionOrder: ["projects", "skills", "internships", "education", "campus"],
    description: "技术技能和项目区更突出，强调技术栈、个人贡献和问题解决过程。",
    layoutNote: "项目描述留出更多空间，便于呈现技术实现和结果。"
  },
  {
    id: "creative-media",
    name: "创意传媒型",
    scenario: "适合设计、市场、传媒和品牌类实习",
    tags: ["市场传媒", "创意", "视觉记忆"],
    category: "creative",
    accent: "#0f766e",
    softAccent: "#d1fae5",
    layout: "top-band",
    density: "airy",
    sectionOrder: ["projects", "internships", "campus", "education", "skills"],
    description: "深色标题区搭配清爽强调色，视觉记忆点更强。",
    layoutNote: "适合允许更强风格表达的岗位，但仍保留清晰阅读层级。"
  },
  {
    id: "combined-experience",
    name: "组合经历型",
    scenario: "适合课程、项目、社团与少量实习并重的学生",
    tags: ["市场传媒", "组合经历", "分区清楚"],
    category: "creative",
    accent: "#14b8a6",
    softAccent: "#ccfbf1",
    layout: "timeline",
    density: "standard",
    sectionOrder: ["education", "projects", "campus", "internships", "skills"],
    description: "模块分区清楚，把课程、项目、校园和实习经历组织成一条完整叙事。",
    layoutNote: "适合经历类型比较杂，需要快速说明每段经历价值的学生。"
  }
] as const;

export type ResumeTemplateId = (typeof resumeTemplates)[number]["id"];
export type ResumeTemplate = (typeof resumeTemplates)[number];

export const defaultTemplateId: ResumeTemplateId = "modern-campus";

export function getResumeTemplate(templateId: string | null | undefined): ResumeTemplate {
  return resumeTemplates.find((template) => template.id === templateId) ?? resumeTemplates[0];
}
