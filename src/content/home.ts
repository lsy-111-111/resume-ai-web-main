import { site } from "./site";

export const homeContent = {
  hero: {
    title: "把你的课程、项目和校园经历，整理成一份能投实习 / 校招的简历",
    description:
      "上传旧简历，先看问题清单；没有简历，也可以按引导生成第一版。AI 会帮你诊断结构、改写经历、匹配目标岗位，并导出 PDF 简历草稿。",
    primaryCTA: { label: site.primaryCTA, href: "/start?entry=check" },
    secondaryCTA: { label: site.secondaryCTA, href: "/start?entry=build" },
    trustItems: ["先体验，本地草稿", "内容可编辑", "支持 PDF 导出", "不建议虚构经历"]
  },
  painPoints: {
    title: "不是经历太少，而是还没写成岗位能看懂的表达",
    items: [
      {
        title: "不知道写什么",
        description: "课程项目、社团、竞赛、志愿经历，不确定哪些能放进简历。"
      },
      {
        title: "写出来像流水账",
        description: "只写负责、参与、协助，没有说清楚动作、方法和结果。"
      },
      {
        title: "投递前没把握",
        description: "不知道简历问题在结构、表达，还是和岗位要求不匹配。"
      },
      {
        title: "每个岗位都要重新改",
        description: "产品、运营、技术、市场岗位重点不同，手动改版本很耗时。"
      }
    ],
    cta: { label: "先查我的简历问题", href: "/start?entry=check" }
  },
  pathSelector: {
    title: "你现在是哪种情况？",
    paths: [
      {
        title: "我已经有一版简历",
        description: "上传本地简历文件，选择目标岗位，查看完整度、表达质量和岗位匹配问题。",
        cta: { label: "上传简历开始诊断", href: "/start?entry=check" }
      },
      {
        title: "我还没有简历",
        description: "选择求职阶段、目标岗位和经历类型，按模块生成第一版简历草稿。",
        cta: { label: "从零生成第一版", href: "/start?entry=build" }
      }
    ],
    trustItems: []
  },
  resultPreview: {
    title: "你会先看到一份具体的诊断结果，而不是一句泛泛建议",
    metrics: [
      { label: "完整度", value: "82", description: "基础信息、教育经历、项目经历、技能证书是否缺失。" },
      { label: "表达质量", value: "76", description: "是否存在空泛描述、结果不清、关键词不足。" },
      { label: "岗位匹配度", value: "71", description: "当前简历是否突出目标岗位需要的能力。" }
    ],
    issues: ["项目描述缺少个人贡献", "技能关键词和目标岗位不够贴合", "校园经历结果表达偏弱"],
    cta: { label: "免费生成诊断报告", href: "/start?entry=check" }
  },
  rewriteExample: {
    title: "把“参与过”改成更清楚的简历表达",
    before: "参与社群活动运营，负责内容发布。",
    after: "围绕活动目标整理发布计划，完成社群内容更新、用户提醒和反馈收集，帮助团队复盘活动效果。",
    note: "AI 不替你编数据，只帮你把真实经历写得更清楚。",
    cta: { label: "试试改写我的经历", href: "/start?entry=build" }
  },
  scenarios: {
    title: "不同背景，用不同写法",
    items: [
      "零实习经历：重点整理课程项目、竞赛、社团和志愿经历。",
      "产品 / 运营方向：突出用户理解、执行过程、数据意识和协作能力。",
      "技术方向：突出项目背景、技术栈、个人贡献和结果。",
      "转专业求职：重新组织经历，突出可迁移能力。"
    ],
    primaryCTA: { label: site.secondaryCTA, href: "/start?entry=build" },
    secondaryCTA: { label: "查看简历模板", href: "/templates" }
  },
  trustBoundary: {
    title: "你的简历内容，需要由你确认和控制",
    items: [
      "AI 不保证录用结果：它提供诊断、改写和结构建议，最终内容需要你确认。",
      "不建议编造经历：建议基于真实课程、项目、实习和校园经历优化表达。",
      "使用本地草稿：你可以先体验诊断或生成，再选择模板并下载 PDF。",
      "支持数据删除说明：隐私政策中应说明数据收集、保存、使用和删除方式。"
    ],
    cta: { label: site.primaryCTA, href: "/start?entry=check" }
  },
  finalCTA: {
    title: "先看问题，再决定怎么改",
    description:
      "有旧简历，先做一次诊断；没有简历，从零生成第一版。准备投多个岗位，可以保存不同版本，后续继续优化。",
    primaryCTA: { label: site.primaryCTA, href: "/start?entry=check" },
    secondaryCTA: { label: site.secondaryCTA, href: "/start?entry=build" }
  }
} as const;
