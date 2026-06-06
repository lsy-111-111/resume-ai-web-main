"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics/track";

function getClickableText(element: HTMLElement) {
  return element.innerText.replace(/\s+/g, " ").trim().slice(0, 80);
}

function shouldTrackClick(element: HTMLElement) {
  const text = getClickableText(element);
  const href = element instanceof HTMLAnchorElement ? element.getAttribute("href") ?? "" : "";

  return (
    text === site.primaryCTA ||
    text === site.secondaryCTA ||
    text === site.exportCTA ||
    text.includes("开始") ||
    text.includes("诊断") ||
    text.includes("下载 PDF") ||
    text.includes("使用这个模板") ||
    href.startsWith("/start") ||
    href === "/export"
  );
}

export function AnalyticsBootstrap() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") {
      trackEvent("page_view_home");
    }
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const clickable = target.closest("a,button");
      if (!(clickable instanceof HTMLElement) || !shouldTrackClick(clickable)) {
        return;
      }

      trackEvent("cta_click", {
        ctaName: getClickableText(clickable),
        position: pathname
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  return null;
}
