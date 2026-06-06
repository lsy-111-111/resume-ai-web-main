import type { Metadata } from "next";
import { AnalyticsBootstrap } from "@/components/analytics/AnalyticsBootstrap";
import { MobileBottomCTA } from "@/components/layout/MobileBottomCTA";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.seoBaseUrl),
  title: {
    default: site.defaultTitle,
    template: `%s | ${site.siteName}`
  },
  description: site.defaultDescription
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <AnalyticsBootstrap />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBottomCTA />
      </body>
    </html>
  );
}
