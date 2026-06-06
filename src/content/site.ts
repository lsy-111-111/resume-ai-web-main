export const site = {
  siteName: "赛途 Campus",
  siteDescription: "面向中国大学生的竞赛信息、备赛资源与 AI 简历辅助平台。",
  defaultTitle: "大学生竞赛信息与备赛资源平台",
  defaultDescription:
    "查找大学生竞赛信息，获取备赛资料、策划书、PPT 答辩模板和 AI 简历辅助。",
  primaryCTA: "查看竞赛信息",
  secondaryCTA: "找竞赛资源",
  saveCTA: "保存本地草稿",
  versionCTA: "复制为新岗位版本",
  exportCTA: "下载 PDF 简历",
  contactEmail: "contact@example.com",
  seoBaseUrl: "http://localhost:3000",
  legalLinks: [
    { label: "隐私政策", href: "/privacy" },
    { label: "用户协议", href: "/terms" }
  ],
  placeholders: {
    brandNotice: "赛事来源、域名、联系邮箱和主体信息需上线前人工定稿与核验。"
  }
} as const;

export type SiteConfig = typeof site;
