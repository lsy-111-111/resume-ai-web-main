import Link from "next/link";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link className="font-serif text-lg font-semibold text-ink" href="/">
          {site.siteName}
        </Link>
        <nav aria-label="主导航" className="hidden items-center gap-2 text-sm font-semibold text-ink/70 md:flex">
          {navigation.header.map((item) => (
            <Link className="rounded-full px-3 py-2 transition hover:bg-ink hover:text-card" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink className="hidden md:inline-flex" href="/">
          回到首页
        </ButtonLink>
      </div>
    </header>
  );
}
