import { site } from "./site";

export const navigation = {
  header: [
    { label: "竞赛信息", href: "/competitions" },
    { label: "竞赛资源", href: "/resources" },
    { label: "简历助手", href: "/start?entry=build&step=entry" },
    { label: "模板", href: "/templates" }
  ],
  footer: [
    { label: "首页", href: "/" },
    { label: "竞赛信息", href: "/competitions" },
    { label: "竞赛资源", href: "/resources" },
    { label: "模板", href: "/templates" },
    ...site.legalLinks
  ],
  mobileCTA: {
    primary: { label: "回到首页", href: "/" },
    secondary: { label: "找竞赛资源", href: "/resources" }
  }
} as const;
