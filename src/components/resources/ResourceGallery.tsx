import Image from "next/image";
import { competitionGalleryImages } from "@/content/gallery";

export function ResourceGallery() {
  return (
    <section className="mt-10">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-gold-dark">图片墙</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink md:text-4xl">项目成果一览</h2>
        </div>
        <p className="text-sm font-semibold text-muted-foreground">{competitionGalleryImages.length} 张图片</p>
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {competitionGalleryImages.map((image, index) => (
          <article
            className="mb-5 break-inside-avoid overflow-hidden rounded-card border border-ink/12 bg-card p-3 shadow-soft transition hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_24px_58px_rgba(17,19,15,0.14)]"
            data-testid="competition-gallery-card"
            key={image.id}
          >
            <a aria-label={`查看原图：${image.title}`} href={image.src} rel="noopener noreferrer" target="_blank">
              <div className="overflow-hidden rounded-[18px] border border-ink/8 bg-paper">
                <Image
                  alt={image.alt}
                  className="h-auto w-full object-contain"
                  height={image.height}
                  loading={index < 2 ? undefined : "eager"}
                  priority={index < 2}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  src={image.src}
                  width={image.width}
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-3">
                <h3 className="text-sm font-semibold leading-6 text-ink">{image.title}</h3>
                <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-card">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
