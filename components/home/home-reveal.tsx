"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { ReactNode } from "react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HomeRevealProps = {
  children: ReactNode;
};

export function HomeReveal({ children }: HomeRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(elements, { opacity: 1, y: 0 });
        return;
      }

      const lenis = new Lenis({
        anchors: true,
        smoothWheel: true,
        syncTouch: false,
      });
      const updateScrollTrigger = () => ScrollTrigger.update();
      const updateLenis = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      gsap.set(elements, { opacity: 0, y: 24 });
      gsap.to(elements[0], {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      });

      const batch = ScrollTrigger.batch(elements.slice(1), {
        start: "top 88%",
        once: true,
        onEnter: (batchElements) => {
          gsap.to(batchElements, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
          });
        },
      });

      const refresh = () => ScrollTrigger.refresh();
      const resizeObserver = new ResizeObserver(refresh);
      resizeObserver.observe(containerRef.current!);

      window.addEventListener("load", refresh);
      void document.fonts.ready.then(refresh);
      window.requestAnimationFrame(refresh);

      return () => {
        batch.forEach((trigger) => trigger.kill());
        resizeObserver.disconnect();
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(updateLenis);
        lenis.off("scroll", updateScrollTrigger);
        lenis.destroy();
      };
    },
    { scope: containerRef },
  );

  return (
    <main ref={containerRef} className="overflow-x-clip bg-stone-50">
      {children}
    </main>
  );
}
