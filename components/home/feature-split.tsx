import Image from "next/image";
import Link from "next/link";

import { homeData } from "@/data/home";

export function FeatureSplit() {
  const { feature } = homeData;

  return (
    <section
      id="ingredients"
      aria-labelledby="feature-title"
      className="grid bg-stone-100 text-stone-900 lg:grid-cols-2"
    >
      <div className="relative aspect-[4/5] min-h-[28rem] lg:aspect-auto lg:min-h-[42rem]">
        <Image
          src={feature.image.src}
          alt={feature.image.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center px-4 py-16 md:px-10 md:py-24 lg:px-16">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
          {feature.eyebrow}
        </p>
        <h2
          id="feature-title"
          className="mt-6 max-w-xl font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
        >
          {feature.title}
        </h2>
        <p className="mt-8 max-w-xl text-sm leading-7 text-stone-600 md:text-base">
          {feature.description}
        </p>
        <Link
          href={feature.href}
          className="mt-10 inline-flex w-fit border-b border-stone-900 pb-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-stone-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          {feature.linkLabel}
        </Link>
      </div>
    </section>
  );
}
