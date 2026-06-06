"use client";

import { navigation } from "@/content/navigation";
import { seo } from "@/content/seo";
import { ButtonLink } from "@/components/ui/Button";
import { usePathname } from "next/navigation";

export function MobileBottomCTA() {
  const pathname = usePathname();
  const shouldHide = seo.noindexRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  if (shouldHide) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-card/95 px-5 py-3 shadow-soft backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <ButtonLink className="min-h-11 px-3 text-xs" href={navigation.mobileCTA.primary.href}>
          {navigation.mobileCTA.primary.label}
        </ButtonLink>
        <ButtonLink className="min-h-11 px-3 text-xs" href={navigation.mobileCTA.secondary.href} variant="outline">
          {navigation.mobileCTA.secondary.label}
        </ButtonLink>
      </div>
    </div>
  );
}
