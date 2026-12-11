import Image from "next/image";
import Link from "next/link";

import type { HomeData } from "@/data/home";

type EditorialBannerProps = {
  banner: HomeData["editorialBanners"][number];
};

export function EditorialBanner({ banner }: EditorialBannerProps) {
  return (
    <section className="relative min-h-[75svh] overflow-hidden bg-stone-900 text-stone-50">
      <Image
        src={banner.image.src}
        alt={banner.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-stone-950/45" />

      <div className="relative z-10 flex min-h-[75svh] flex-col justify-end px-4 py-10 md:px-10 md:py-14 lg:px-16">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-200">
          {banner.eyebrow}
        </p>
        <h2 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
          {banner.title}
        </h2>
        <Link
          href={banner.href}
          className="mt-8 inline-flex w-fit border-b border-stone-50 pb-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-stone-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-50"
        >
          {banner.buttonLabel}
        </Link>
      </div>
    </section>
  );
}
