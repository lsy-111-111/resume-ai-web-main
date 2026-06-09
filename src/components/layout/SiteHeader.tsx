"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function getPathFromHref(href: string) {
  const path = href.split("?")[0] || "/";
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

function isActiveNavItem(pathname: string, href: string) {
  const targetPath = getPathFromHref(href);
  const currentPath = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  if (targetPath === "/start") {
    return currentPath === "/start" || currentPath === "/builder" || currentPath === "/check" || currentPath === "/export";
  }

  if (targetPath === "/") {
    return currentPath === "/";
  }

  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link className="font-serif text-lg font-semibold text-ink" href="/">
          {site.siteName}
        </Link>
        <nav aria-label="主导航" className="hidden items-center gap-2 text-sm font-semibold md:flex">
          {navigation.header.map((item) => {
            const active = isActiveNavItem(pathname, item.href);

            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40",
                  active
                    ? "border border-gold/45 bg-card text-ink shadow-[0_10px_28px_rgba(17,19,15,0.08)] after:absolute after:-bottom-[7px] after:left-1/2 after:h-[3px] after:w-6 after:-translate-x-1/2 after:rounded-full after:bg-gold after:content-['']"
                    : "text-ink/70 hover:bg-ink hover:text-card"
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <ButtonLink className="hidden md:inline-flex" href="/">
          回到首页
        </ButtonLink>
      </div>
    </header>
  );
}
