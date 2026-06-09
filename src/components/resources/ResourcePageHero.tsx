import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { competitionGalleryImages } from "@/content/gallery";

export function ResourcePageHero() {
  const previewImages = competitionGalleryImages.slice(0, 3);

  return (
    <section className="overflow-hidden rounded-[28px] bg-ink px-5 py-10 text-card shadow-soft ring-1 ring-card/10 md:px-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-center">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold text-gold">竞赛成果图库</p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">
            把项目里的获奖图片集中展示
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-card/75">
            当前收录 {competitionGalleryImages.length} 张竞赛证书和成果图片，统一整理成清晰的图片墙，方便浏览、核对和展示。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/competitions" variant="secondary">
              查看竞赛信息
            </ButtonLink>
            <ButtonLink href="/" variant="darkOutline">
              回到首页
            </ButtonLink>
          </div>
        </div>

        <div className="relative min-h-[260px] sm:min-h-[320px]">
          {previewImages.map((image, index) => (
            <div
              className={[
                "absolute overflow-hidden rounded-2xl border border-card/15 bg-card p-2 shadow-[0_22px_54px_rgba(0,0,0,0.28)]",
                index === 0 ? "left-0 top-5 w-[54%] rotate-[-5deg]" : "",
                index === 1 ? "right-0 top-0 w-[58%] rotate-[4deg]" : "",
                index === 2 ? "bottom-0 left-[24%] w-[54%] rotate-[-1deg]" : ""
              ].join(" ")}
              key={image.id}
            >
              <Image
                alt={image.alt}
                className="h-auto w-full rounded-xl object-contain"
                height={image.height}
                priority={index === 0}
                src={image.src}
                width={image.width}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
