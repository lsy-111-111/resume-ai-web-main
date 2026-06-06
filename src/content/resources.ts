export type ResourceCategory = {
  id: string;
  title: string;
  description: string;
};

export type ResourceStage = {
  id: string;
  title: string;
  description: string;
};

export type RecommendedResource = {
  title: string;
  description: string;
  tag: string;
};

export const resourceCategories = [
  {
    id: "strategy",
    title: "比赛攻略",
    description: "快速理解赛制、报名节点、提交材料和常见评审关注点。"
  },
  {
    id: "proposal",
    title: "策划书 / 项目计划书模板",
    description: "把选题背景、目标用户、实施路径和成果形式写成可提交文档。"
  },
  {
    id: "presentation",
    title: "PPT / 答辩模板",
    description: "整理路演结构、答辩逻辑、作品亮点和团队分工。"
  },
  {
    id: "business-plan",
    title: "商业计划书模板",
    description: "适合创新创业、商赛、商业精英挑战赛等项目打磨商业闭环。"
  },
  {
    id: "case-study",
    title: "获奖作品 / 案例拆解",
    description: "从真实作品中学习题目选择、材料组织、展示节奏和亮点表达。"
  },
  {
    id: "toolkit",
    title: "历年真题 / 工具包",
    description: "按赛道沉淀资料、检查清单、调研工具和复盘模板。"
  }
] satisfies ResourceCategory[];

export const resourceStages = [
  {
    id: "research",
    title: "选题调研",
    description: "先看赛事方向、官方要求和往届案例，判断题目是否适合团队能力。"
  },
  {
    id: "team",
    title: "组队分工",
    description: "明确产品、技术、设计、文档、路演职责，让材料准备不挤在最后。"
  },
  {
    id: "solution",
    title: "方案设计",
    description: "把问题、用户、技术路径、成本和预期成果整理成可论证方案。"
  },
  {
    id: "writing",
    title: "文档撰写",
    description: "用模板统一项目计划书、商业计划书、说明书和附件材料。"
  },
  {
    id: "defense",
    title: "路演答辩",
    description: "用清晰的 PPT 讲清价值、方法、进展、结果和下一步计划。"
  },
  {
    id: "resume",
    title: "竞赛经历沉淀",
    description: "赛后把个人分工、技术方法、结果证明整理成可投递的简历表达。"
  }
] satisfies ResourceStage[];

export const recommendedResources = [
  {
    title: "竞赛报名信息检查清单",
    description: "记录报名时间、参赛对象、提交材料、团队人数、官方链接和关键截止日期。",
    tag: "赛前"
  },
  {
    title: "项目计划书结构模板",
    description: "适合把调研背景、痛点分析、方案路径、实施计划和预期成果串起来。",
    tag: "文档"
  },
  {
    title: "路演答辩 8 页骨架",
    description: "用问题、方案、验证、成果、团队和计划组成一套轻量答辩结构。",
    tag: "答辩"
  }
] satisfies RecommendedResource[];

export const resourceResumeHelper = {
  title: "把备赛过程变成简历素材",
  description: "整理竞赛项目时，同步记录个人分工、关键动作、工具方法和结果证据，赛后就能快速生成简历表达。",
  primaryCTA: { label: "整理我的竞赛经历", href: "/start?entry=build" },
  secondaryCTA: { label: "查看简历模板", href: "/templates" }
} as const;
