"use client";

import { useRef } from "react";

import type { Product } from "@/data/home";
import { ProductCard } from "@/components/home/product-card";

type ProductCarouselProps = {
  id: string;
  products: Product[];
};

export function ProductCarousel({ id, products }: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.82,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-controls={id}
          aria-label="Voir les produits précédents"
          className="flex size-11 items-center justify-center border border-stone-900 text-stone-900 transition-colors hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:bg-stone-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 fill-none stroke-current"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-controls={id}
          aria-label="Voir les produits suivants"
          className="flex size-11 items-center justify-center border border-stone-900 text-stone-900 transition-colors hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:bg-stone-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 fill-none stroke-current"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div
        ref={carouselRef}
        id={id}
        role="region"
        aria-label="Produits"
        aria-roledescription="carrousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            scroll(-1);
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            scroll(1);
          }
        }}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5"
      >
        {products.map((product) => (
          <div
            key={product.name}
            className="basis-[78%] shrink-0 snap-start md:basis-[48%] lg:basis-[calc(25%-0.9375rem)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
