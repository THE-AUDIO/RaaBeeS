"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "Collections", href: "/#collections" },
  { label: "Nos soins", href: "/#soins" },
  { label: "Ingrédients", href: "/#ingredients" },
  { label: "Notre histoire", href: "/#histoire" },
  { label: "Conseils beauté", href: "/#conseils" },
  { label: "Boutique", href: "/#boutique" },
  { label: "Contact", href: "/#contact" },
] as const;

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Échap + blocage du défilement quand le menu est ouvert
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const duration = reduced ? 0 : 0.35;

      gsap.to("[data-menu]", { autoAlpha: open ? 1 : 0, duration });

      if (open) {
        gsap.fromTo(
          "[data-card]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration, stagger: reduced ? 0 : 0.06, ease: "power2.out" },
        );
      }
    },
    { dependencies: [open], scope: headerRef },
  );

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 text-stone-900 h-max">
      <nav aria-label="Navigation principale">
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center border-b border-stone-900/10 bg-stone-50 px-4 md:px-10">
          <button
            type="button"
            className="group justify-self-start flex size-11 items-center justify-center"
            aria-controls="menu"
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen(!open)}
          >
            <span className="relative block size-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "top-[9px] rotate-45" : "top-[5px]"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "top-[9px] -rotate-45" : "top-[13px]"
                }`}
              />
            </span>
          </button>

          <Link href="/" onClick={close} className="font-serif text-2xl tracking-[0.12em] md:text-3xl">
            RaaBeeS
          </Link>

          <Link
            href="/#collections"
            onClick={close}
            className="hidden justify-self-end border border-stone-900 px-4 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-stone-900 hover:text-stone-50 md:block"
          >
            Collections
          </Link>
        </div>

        <div
          id="menu"
          data-menu
          className="invisible absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-stone-900/10 bg-stone-50 opacity-0"
        >
          <ul className="grid gap-3 p-4 md:grid-cols-4 md:gap-4 md:p-10">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.href} data-card>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex items-center border border-stone-900/15 transition-colors hover:border-stone-900 aria-[current=page]:border-stone-900 md:flex-col md:items-stretch"
                >
                  {/* Remplacer par <Image /> pour mettre une photo */}
                  <span className="size-20 shrink-0 bg-gradient-to-br from-stone-200 to-stone-300 md:h-64 md:w-full" />
                  <span className="flex flex-col gap-1 p-4">
                    <span className="text-xs text-stone-500">0{i + 1}</span>
                    <span className="font-serif text-2xl">{item.label}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-4 pb-6 text-sm text-stone-500 md:px-10">
            Beauté naturelle, pensée avec intention.
          </p>
        </div>
      </nav>
    </header>
  );
}