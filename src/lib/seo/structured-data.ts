import { site } from "@/content/site";

function siteUrl(path = "/") {
  return new URL(path, process.env.NEXT_PUBLIC_SITE_URL ?? site.seoBaseUrl).toString();
}

export function createWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.siteName,
    description: site.siteDescription,
    url: siteUrl("/")
  };
}

export function createSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "赛途 Campus AI 简历辅助",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: "把竞赛项目、校园经历和真实成果整理成简历表达的辅助工具。",
    url: siteUrl("/start")
  };
}
