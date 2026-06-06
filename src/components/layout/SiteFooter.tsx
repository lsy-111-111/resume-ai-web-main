import Link from "next/link";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-card px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-serif text-lg font-semibold text-ink">{site.siteName}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{site.siteDescription}</p>
          <p className="mt-2 text-xs text-ink/45">{site.placeholders.brandNotice}</p>
        </div>
        <nav aria-label="页脚导航" className="flex flex-wrap gap-4 text-sm font-medium text-ink/70">
          {navigation.footer.map((item) => (
            <Link className="transition hover:text-gold-dark" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
