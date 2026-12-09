"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const finish = () => {
      container.style.display = "none";
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      finish();
      document.body.style.overflow = previousOverflow;
      return;
    }

    const context = gsap.context(() => {
      const counter = { value: 0 };

      const timeline = gsap.timeline({
        onComplete: () => {
          finish();
          document.body.style.overflow = previousOverflow;
        },
      });

      timeline
        .fromTo(
          ".preloader-card",
          { scale: 0.85, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 0.6, stagger: 0.25, ease: "power2.out" },
          0
        )
        .to(
          counter,
          {
            value: 100,
            duration: 2.6,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = Math.round(counter.value).toString();
              }
            },
          },
          0
        )
        .to(container, { yPercent: -100, duration: 0.8, ease: "power4.inOut", delay: 0.15 });
    }, container);

    return () => {
      context.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="preloader"
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-bg-alt px-6 py-8 text-ink-dark md:px-12"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-ink-muted">
        <span>DOE Media — Case Study</span>
        <span>01 / 06</span>
      </div>

      <div className="relative mx-auto flex items-center justify-center">
        <div className="preloader-card h-48 w-36 -rotate-6 rounded-xl bg-bg-dark shadow-lg" />
        <div className="preloader-card absolute h-52 w-40 rotate-3 rounded-xl bg-accent-sage shadow-xl" />
        <div className="preloader-card absolute flex h-56 w-44 items-end rounded-xl bg-accent-lime p-4 shadow-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-dark">
            Cymbiotika
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-line-dark pt-4">
        <span className="font-display text-2xl font-light tracking-tight md:text-4xl">
          DOE × Cymbiotika
        </span>
        <div className="tabular-nums font-display text-5xl font-light tracking-tighter md:text-7xl">
          <span ref={countRef}>0</span>
        </div>
      </div>
    </div>
  );
}
