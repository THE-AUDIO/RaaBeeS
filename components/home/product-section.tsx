import Link from "next/link";

import type { ProductSectionData } from "@/data/home";
import { ProductCarousel } from "@/components/home/product-carousel";

type ProductSectionProps = {
  section: ProductSectionData;
};

export function ProductSection({ section }: ProductSectionProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="bg-stone-50 px-4 py-20 text-stone-900 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mb-10 flex items-end justify-between gap-6 border-b border-stone-300 pb-5 md:mb-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
            {section.eyebrow}
          </p>
          <h2
            id={`${section.id}-title`}
            className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl"
          >
            {section.title}
          </h2>
        </div>
        <Link
          href={section.href}
          className="shrink-0 border-b border-stone-900 pb-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-stone-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          Tout voir
        </Link>
      </div>

      <ProductCarousel
        id={`${section.id}-carousel`}
        products={section.products}
      />
    </section>
  );
}
