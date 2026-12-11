import Image from "next/image";
import Link from "next/link";

import { homeData } from "@/data/home";

export function Hero() {
  const { hero } = homeData;

  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative min-h-[calc(100svh-72px)] overflow-hidden bg-stone-950"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover grayscale"
      />
      <div className="absolute inset-0 bg-stone-950/35" />

      <div className="relative z-10 flex min-h-[calc(100svh-72px)] flex-col justify-end px-4 py-8 text-stone-50 md:px-10 md:py-12 lg:px-16">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em]">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="font-serif text-[clamp(4rem,15vw,13rem)] leading-[0.78] tracking-[-0.06em]"
            >
              {hero.title}
            </h1>
          </div>
          <Link
            href={hero.linkHref}
            className="inline-flex w-fit items-center border-b border-stone-50 pb-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-stone-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-50 md:mb-2"
          >
            {hero.linkLabel}
          </Link>
        </div>
        <p className="mt-6 max-w-sm text-sm leading-6 text-stone-200 md:text-base">
          {hero.description}
        </p>
      </div>
    </section>
  );
}
