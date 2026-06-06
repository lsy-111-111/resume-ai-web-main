export const jobCategories = [
  { id: "product", label: "产品", description: "产品实习、产品运营、用户研究方向", keywords: ["用户理解", "需求分析", "项目协作"] },
  { id: "operations", label: "运营", description: "内容运营、活动运营、用户运营方向", keywords: ["内容运营", "活动执行", "数据复盘"] },
  { id: "engineering", label: "技术", description: "前端、后端、算法、测试开发方向", keywords: ["技术栈", "项目贡献", "问题定位"] },
  { id: "finance", label: "金融", description: "金融、咨询、投研、行业分析方向", keywords: ["分析能力", "严谨表达", "研究整理"] },
  { id: "marketing", label: "市场", description: "市场、公关、品牌、增长方向", keywords: ["传播策略", "活动策划", "用户反馈"] },
  { id: "design", label: "设计", description: "视觉设计、交互设计、作品集方向", keywords: ["作品集", "体验优化", "视觉表达"] }
] as const;

export const userStages = [
  { id: "graduate", label: "应届", description: "准备春招、秋招或校招投递" },
  { id: "internship", label: "找实习", description: "想快速做出一版可投递的实习简历" },
  { id: "no-internship", label: "零实习", description: "希望挖掘课程、项目、社团和竞赛经历" },
  { id: "career-switch", label: "跨专业", description: "需要突出可迁移能力和岗位相关关键词" }
] as const;
