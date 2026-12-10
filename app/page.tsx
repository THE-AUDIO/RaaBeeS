"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Inter_Tight } from "next/font/google";

const font = Inter_Tight({ subsets: ["latin"], weight: ["300", "600", "700"] });

// Pour utiliser tes photos : place-les dans /public et ajoute image: "/photo1.jpg"
const CARDS: { image?: string; background: string; rotate: number }[] = [
  {image: "/photo1.jpg", background: "linear-gradient(180deg,#06418f,#1673c4)", rotate: 0.8 },
  {image: "/photo2.jpeg", background: "linear-gradient(180deg,#0b4f9e,#e8a25c)", rotate: -1.2 },
  {image: "/photo3.jpeg", background: "linear-gradient(180deg,#0d3b66,#3fa7a0)", rotate: 1.4 },
  {image: "/photo4.jpeg",  background: "linear-gradient(180deg,#123c7c,#d96c4f)", rotate: -0.6 },
];

gsap.registerPlugin(useGSAP);

const DURATION = 4; // durée du chargement en secondes

export default function LoadingPage() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(loaderRef);
      const counter = q("[data-counter]")[0];
      const cards = q("[data-card]");
      const step = DURATION / cards.length; // une tranche par carte
      const value = { n: 0 };

      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      // Compteur 0 → 100
      tl.to(
        value,
        {
          n: 100,
          duration: DURATION,
          ease: "none",
          onUpdate: () => {
            counter.textContent = String(Math.round(value.n));
          },
        },
        0
      );

      // Ligne de progression de l'en-tête
      tl.fromTo(
        q("[data-line]"),
        { scaleX: 0 },
        { scaleX: 1, duration: DURATION, ease: "none" },
        0
      );

      // Les cartes montent une à une
      gsap.set(cards, { visibility: "visible" });
      tl.fromTo(
        cards,
        {
          y: () => window.innerHeight,
          yPercent: (i: number) => i * 4,
          rotation: (i: number) => CARDS[i].rotate * 5,
        },
        {
          y: 0,
          rotation: (i: number) => CARDS[i].rotate,
          duration: step,
          stagger: step,
          ease: "power3.out",
        },
        0
      );

      // Le loader glisse vers le haut
      tl.to(
        loaderRef.current,
        { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
        "+=0.4"
      );
    },
    { scope: loaderRef }
  );

  return (
    <main className={`${font.className} min-h-svh bg-white text-[#141615]`}>
      {!done && (
        <div ref={loaderRef} className="fixed inset-0 z-50 overflow-hidden bg-white">
          <header className="absolute top-0 right-4 left-4 z-10 grid grid-cols-[1fr_auto_1fr] border-b border-neutral-200 pt-[30px] pb-6 text-[10px] font-bold tracking-[0.12em] uppercase md:right-[4.1vw] md:left-[3.33vw] md:text-[13px]">
            <span>Nova Media</span>
            <span>( Case Study )</span>
            <span className="text-right">Solaris</span>
            <div
              data-line
              className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-[#141615]"
            />
          </header>

          <h1 className="absolute uppercase top-[14%] left-4 z-[2] text-[11vw] leading-none font-bold whitespace-nowrap md:top-[49%] md:left-[3.33vw] md:-translate-y-1/2 md:text-[5.8vw]">
            <span className="pr-2">01 </span><span>Minute</span>
          </h1>

          <div className="absolute top-[28%] left-1/2 aspect-[42/55] w-[64vw] -translate-x-1/2 md:top-1/4 md:w-[min(22vw,46vh)]">
            {CARDS.map((card, i) => (
              <div
                key={i}
                data-card
                className="invisible absolute inset-0 rounded-[14px] will-change-transform"
                style={{
                  background: card.image
                    ? `url(${card.image}) center / cover`
                    : card.background,
                }}
              />
            ))}
          </div>

          <h2 className="absolute uppercase right-4 bottom-[14%] z-[2] text-[11vw] leading-none font-bold tracking-[-0.05em] md:top-[49%] md:right-[4.1vw] md:bottom-auto md:-translate-y-1/2 md:text-[5.8vw]">
            Beautés
          </h2>

          <span data-counter className="absolute right-4 bottom-[2vh] text-[18vw] leading-none font-light tracking-[-0.05em] tabular-nums md:right-[3.8vw] md:text-[7.8vw]">
            0
          </span>
        </div>
      )}

      {/* Le contenu de ton site, visible après le chargement */}
      <section className="grid min-h-svh place-items-center p-6 text-2xl">
        <p>Bienvenue sur une minute beautés.</p>
      </section>
    </main>
  );
}