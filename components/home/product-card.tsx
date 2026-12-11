"use client";

import Image from "next/image";

import type { Product } from "@/data/home";
import { useCart } from "@/components/home/cart";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, decreaseItem, quantityFor } = useCart();
  const quantity = quantityFor(product.name);

  return (
    <article className="group border border-stone-300 bg-stone-50 text-stone-900">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 48vw, 78vw"
          className="object-cover opacity-100 group-hover:opacity-0"
        />
        <Image
          src={product.hoverImage.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 48vw, 78vw"
          className="object-cover opacity-0 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <div className="grid gap-2 border-t border-stone-300 p-3 md:p-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-stone-500">
          {product.category}
        </p>
        <h3 className="font-serif text-xl leading-tight md:text-2xl">
          {product.name}
        </h3>
        <p className="text-sm font-medium tabular-nums text-stone-700">
          <span className="sr-only">Prix indicatif : </span>
          {product.price}
        </p>
        {quantity === 0 ? (
          <button
            type="button"
            onClick={() => addItem(product)}
            className="mt-2 inline-flex min-h-11 items-center justify-center border border-stone-900 px-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-stone-900 hover:text-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:bg-stone-700"
          >
            Ajouter au panier
          </button>
        ) : (
          <div
            className="mt-2 flex min-h-11 items-center justify-between border border-stone-900"
            aria-label={`Quantité de ${product.name}`}
          >
            <button
              type="button"
              onClick={() => decreaseItem(product.name)}
              aria-label={`Retirer une unité de ${product.name}`}
              className="flex size-11 items-center justify-center hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-stone-900"
            >
              −
            </button>
            <span className="text-sm tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => addItem(product)}
              aria-label={`Ajouter une unité de ${product.name}`}
              className="flex size-11 items-center justify-center hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-stone-900"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
