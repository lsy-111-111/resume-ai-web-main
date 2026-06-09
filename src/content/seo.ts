import { site } from "./site";

export const seo = {
  default: {
    title: site.defaultTitle,
    description: site.defaultDescription,
    canonical: "/"
  },
  pages: {
    home: {
      title: site.defaultTitle,
      description: site.defaultDescription,
      canonical: "/",
      index: true
    },
    templates: {
      title: "大学生简历模板｜实习、校招、零实习简历模板",
      description: "选择适合实习、校招、零实习、技术项目、产品运营方向的学生简历模板。",
      canonical: "/templates",
      index: true
    },
    competitions: {
      title: "大学生竞赛信息库｜创新创业、科技工程、职业规划竞赛",
      description:
        "整理适合大学生关注的竞赛信息，包含创新创业、数字媒体、物联网、AI 应用、机械创新、职业规划等方向。",
      canonical: "/competitions",
      index: true
    },
    resources: {
      title: "大学生竞赛成果图库｜获奖证书与项目图片展示",
      description: "集中展示项目里的竞赛证书、获奖图片和成果图片，方便浏览、核对和展示。",
      canonical: "/resources",
      index: true
    },
    privacy: {
      title: "隐私政策",
      description: "了解简历草稿、AI 调用、竞赛资料、外部链接和删除方式。",
      canonical: "/privacy",
      index: true
    },
    terms: {
      title: "用户协议",
      description: "了解竞赛信息、备赛资源、AI 简历辅助和导出服务的使用规则与责任边界。",
      canonical: "/terms",
      index: true
    }
  },
  noindexRoutes: ["/start", "/check", "/builder", "/export"]
} as const;
