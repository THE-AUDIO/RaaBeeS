# Documentation d'implémentation Next.js : Cymbiotika — DOE Media

> **Référence originale :** https://doemedia.com/cymbiotika/  
> **Stack cible :** Next.js 15+ (App Router), TypeScript, Tailwind CSS, GSAP `3.12.5` + ScrollTrigger, Lenis `1.1.20`, Three.js `0.169.0`  
> **Objectif :** Reproduire fidèlement la direction artistique, l'identité visuelle, le défilement fluide, le preloader (`0 → 100`), les schémas éditoriaux et les nuages de particules 3D de l'étude de cas **Cymbiotika — DOE Media**.

---

## Sommaire

1. [Architecture et installation du projet](#1-architecture-et-installation-du-projet)
2. [Design Tokens & CSS global (`globals.css`)](#2-design-tokens--css-global-globalscss)
3. [Layout principal et polices (`layout.tsx`)](#3-layout-principal-et-polices-layouttsx)
4. [Infrastructure de Smooth Scroll & GSAP (`SmoothScroll.tsx`)](#4-infrastructure-de-smooth-scroll--gsap-smoothscrolltsx)
5. [Données structurées (`caseStudyData.ts`)](#5-données-structurées-casestudydatats)
6. [Preloader avec compteur `0 → 100` (`Preloader.tsx`)](#6-preloader-avec-compteur-0--100-preloadertsx)
7. [Nuages de particules 3D Three.js (`ParticleMorph.tsx`)](#7-nuages-de-particules-3d-threejs-particlemorphtsx)
8. [Diagramme radial interactif (`RadialEngine.tsx`)](#8-diagramme-radial-interactif-radialenginetsx)
9. [Page principale assemblée (`page.tsx`)](#9-page-principale-assemblée-pagetsx)
10. [Bonnes pratiques Next.js, performance et accessibilité](#10-bonnes-pratiques-nextjs-performance-et-accessibilité)

---

## 1. Architecture et installation du projet

Bien que la page d'origine soit développée en HTML/CSS/JS vanilla (`next: false`, `nuxt: false`), **Next.js (App Router)** avec **TypeScript** permet de découper proprement les scènes WebGL (`Three.js`), les timelines `GSAP` et les 9 blocs éditoriaux.

### Commandes d'initialisation

```bash
npx create-next-app@latest cymbiotika-case-study --typescript --tailwind --eslint --app --src-dir
cd cymbiotika-case-study

# Installation des bibliothèques d'animation et de rendu 3D (versions exactes relevées)
npm install gsap@3.12.5 lenis@1.1.20 three@0.169.0 lucide-react
npm install -D @types/three
```

### Arborescence recommandée (`src/`)

```text
cymbiotika-case-study/
├── public/
│   ├── fonts/                      # Fichiers .woff2 Neue Haas Display (si disponibles)
│   └── images/                     # Visuels éditoriaux, sachets Cymbiotika, portraits fondateurs
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Polices, métadonnées SEO, SmoothScrollProvider
│   │   ├── page.tsx                # Assemblage des 9 sections de l'étude de cas
│   │   └── globals.css             # Tokens couleurs/typographie, Lenis CSS, animations natives
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Preloader.tsx       # Overlay initial clair + compteur 0 -> 100 + pile de visuels
│   │   │   ├── Navbar.tsx          # Barre fixe supérieure (ancres 01..06 + CTA)
│   │   │   └── Footer.tsx          # Footer vert forêt + logo géant + anneau rotatif 60s
│   │   ├── providers/
│   │   │   └── SmoothScroll.tsx    # Synchronisation Lenis 1.1.20 + GSAP Ticker
│   │   ├── canvas/
│   │   │   ├── ParticleMorph.tsx   # Nuage de particules Three.js ("49%", "8X", "$80K+")
│   │   │   └── FlywheelRing.tsx    # Anneau de particules 3D ("06 | WHAT'S NEXT")
│   │   └── ui/
│   │       ├── RadialEngine.tsx    # Diagramme orbital "the growth engine." (6 nœuds)
│   │       └── MarqueeTicker.tsx   # Bandeau défilant horizontal continu
│   └── data/
│       └── caseStudyData.ts        # Textes, métriques KPIs, piliers et fondateurs
├── package.json
└── README.md
```

---

## 2. Design Tokens & CSS global (`globals.css`)

Les valeurs hexadécimales et RGB ci-dessous reproduisent la palette exacte extraite de la page originale (alternance entre le blanc cassé éditorial `#F2EFE6`, le vert forêt `#0E2A23` et l'accent jaune-citron `#E5F075`).

```css
/* src/app/globals.css */
@import "tailwindcss";

:root {
  /* Fonds */
  --bg-light: #F2EFE6;          /* rgb(242, 239, 230) - Fond éditorial principal */
  --bg-alt: #FAFAFA;            /* rgb(250, 250, 250) - Fond secondaire / preloader */
  --bg-surface-light: #F3F5F0;  /* rgb(243, 245, 240) - Cartes claires */
  --bg-dark: #0E2A23;           /* rgb(14, 42, 35)    - Vert forêt principal */
  --bg-dark-alt: #163F35;       /* rgb(22, 63, 53)    - Vert profond cartes/encarts */

  /* Textes */
  --ink-dark: #0B0F0D;          /* rgb(11, 15, 13)    - Texte principal sur fond clair */
  --ink-muted: #454C48;         /* rgb(69, 76, 72)    - Sous-titres / labels */
  --ink-light: #FFFFFF;         /* rgb(255, 255, 255) - Texte principal sur fond vert */
  --ink-light-muted: rgba(242, 239, 230, 0.72);

  /* Accents & Visualisation de données */
  --accent-lime: #E5F075;       /* rgb(229, 240, 117) - Surlignage & badges clés */
  --accent-sage: #C1D0A6;       /* rgb(193, 208, 166) - Accent secondaire doux */
  --accent-emerald: #2F8A63;    /* rgb(47, 138, 99)   - Courbes & particules */
  --accent-blue: #0D3D78;       /* rgb(13, 61, 120)   - Accents visuels produits */
  --accent-tiktok: #FE2C55;     /* rgb(254, 44, 85)   - Accent TikTok Shop */

  /* Bordures */
  --border-dark: rgba(11, 15, 13, 0.13);
  --border-light: rgba(242, 239, 230, 0.18);

  /* Typographie */
  --font-display: var(--font-neue-haas), var(--font-inter), sans-serif;
  --font-body: var(--font-inter), sans-serif;
}

/* Configuration requise pour Lenis */
html.lenis,
html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

body {
  background-color: var(--bg-light);
  color: var(--ink-dark);
  font-family: var(--font-body);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Animations CSS natives relevées dans le DOM */
@keyframes spinSlow24 {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes spinSlow60 {
  from { transform: scale(1) rotate(0deg); }
  to { transform: scale(1) rotate(360deg); }
}

@keyframes blinkStep {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

.animate-star-24s {
  animation: spinSlow24 24s linear infinite;
}

.animate-ring-60s {
  animation: spinSlow60 60s linear infinite;
}

.animate-status-blink {
  animation: blinkStep 1.6s steps(1) infinite;
}

/* Accessibilité : désactivation des rotations continues */
@media (prefers-reduced-motion: reduce) {
  .animate-star-24s,
  .animate-ring-60s,
  .animate-status-blink {
    animation: none !important;
  }
}
```

---

## 3. Layout principal et polices (`layout.tsx`)

Le site original utilise **Neue Haas Display** (`300`, `400`, `500`) et **Inter** (`300`, `700`). Si vous disposez des fichiers `.woff2` de *Neue Haas Display*, décommentez `localFont` ci-dessous ; sinon `Inter` assure le repli typographique.

```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-inter",
});

/* Décommenter si vous possédez les fichiers Neue Haas Display :
const neueHaas = localFont({
  src: [
    { path: "../../public/fonts/NeueHaasDisplayLight.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/NeueHaasDisplayRoman.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/NeueHaasDisplayMediu.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-neue-haas",
});
*/

export const metadata: Metadata = {
  title: "Cymbiotika Case Study — DOE Media",
  description:
    "Where others failed, DOE delivered. 49% Q4 revenue growth, 8X net subscribers, $80K+ weekly TikTok Shop GMV.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
```

---

## 4. Infrastructure de Smooth Scroll & GSAP (`SmoothScroll.tsx`)

En Next.js, **Lenis** doit être initialisé côté client (`"use client"`) et couplé au `gsap.ticker` pour que `ScrollTrigger` calcule précisément les positions de déclenchement.

```tsx
// src/components/providers/SmoothScroll.tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

---

## 5. Données structurées (`caseStudyData.ts`)

Ce fichier centralise les textes, les indicateurs clés et les étapes observées sur la landing page.

```ts
// src/data/caseStudyData.ts
export const NAV_ITEMS = [
  { id: "brand", num: "01", label: "Brand" },
  { id: "challenge", num: "02", label: "Challenge" },
  { id: "solution", num: "03", label: "Solution" },
  { id: "results", num: "04", label: "Results" },
  { id: "founders", num: "05", label: "Founders" },
  { id: "next", num: "06", label: "Next" },
];

export const HERO_METRICS = [
  { value: "49%", label: "Q4 revenue growth, year-over-year" },
  { value: "8X", label: "Net subscriber growth" },
  { value: "$80K+", label: "Weekly TikTok Shop GMV in 10 weeks" },
];

export const BRAND_PILLARS = [
  {
    num: "01",
    title: "Clean ingredients",
    description:
      "Bioavailable formulations without synthetic fillers, gums, or artificial preservatives.",
  },
  {
    num: "02",
    title: "Clear labels",
    description:
      "Full transparency on sourcing, dosage, and clinical backing for every single pouch.",
  },
  {
    num: "03",
    title: "Real absorption",
    description:
      "Advanced liposomal delivery engineered so nutrients actually reach cellular targets.",
  },
];

export const CHALLENGE_ITEMS = [
  {
    tag: "01 TIKTOK SHOP",
    text: "Cymbiotika tried to crack TikTok Shop with multiple partners — stalling under $1K/week.",
  },
  {
    tag: "02 META + GOOGLE",
    text: "Paid media was broad and disconnected from post-click persona journeys and subscription LTV.",
  },
  {
    tag: "03 CREATIVE",
    text: "Distilling complex liposomal science into scroll-stopping hooks required rapid modular testing.",
  },
];

export const GROWTH_ENGINE_NODES = [
  { num: "01/06", title: "TikTok Shop", detail: "Creator affiliate engine & GMV Max scaling" },
  { num: "02/06", title: "Subscription LTV", detail: "Bundle architecture & retention cohorts" },
  { num: "03/06", title: "Meta", detail: "Persona-driven creative & full-funnel acquisition" },
  { num: "04/06", title: "Google & Bing", detail: "High-intent search capture & brand defense" },
  { num: "05/06", title: "Creative & landing pages", detail: "Custom persona listicles & advertorials" },
  { num: "06/06", title: "Email & lifecycle", detail: "Automated post-purchase & replenishment flows" },
];

export const FOUNDERS = [
  {
    num: "01",
    name: "Shahab Elmi",
    role: "Co-Founder & CEO",
    quote: "DOE didn't just buy media — they built an integrated growth engine across every channel.",
  },
  {
    num: "02",
    name: "Durana Elmi",
    role: "Co-Founder & COO",
    quote: "From TikTok Shop velocity to subscriber retention, the execution speed was unmatched.",
  },
  {
    num: "03",
    name: "Chervin Jafarieh",
    role: "Founder & Chief Visionary Officer",
    quote: "When your product is genuinely better, the right storytelling turns education into scale.",
  },
];
```

---

## 6. Preloader avec compteur `0 → 100` (`Preloader.tsx`)

Reproduit l'écran clair d'ouverture avec le titre `DOE × Cymbiotika`, la pile centrale de visuels produits et le compteur numérique progressif jusqu'à `100` avant de révéler le Hero.

```tsx
// src/components/layout/Preloader.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setHidden(true);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        ".preloader-card",
        { scale: 0.85, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, stagger: 0.25, ease: "power2.out" },
        0
      )
        .to(
          counter,
          {
            val: 100,
            duration: 2.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = Math.round(counter.val).toString();
              }
            },
          },
          0
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
          delay: 0.2,
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAFAFA] px-6 py-8 text-[#0B0F0D] md:px-12"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#454C48]">
        <span>DOE Media — Case Study</span>
        <span>01 / 06</span>
      </div>

      <div className="relative mx-auto flex items-center justify-center">
        <div className="preloader-card h-48 w-36 -rotate-6 rounded-xl bg-[#0E2A23] shadow-lg" />
        <div className="preloader-card absolute h-52 w-40 rotate-3 rounded-xl bg-[#C1D0A6] shadow-xl" />
        <div className="preloader-card absolute flex h-56 w-44 items-end rounded-xl bg-[#E5F075] p-4 shadow-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0B0F0D]">
            Cymbiotika
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-[#0B0F0D]/15 pt-4">
        <span className="text-2xl font-light tracking-tight md:text-4xl">
          DOE × Cymbiotika
        </span>
        <div className="tabular-nums text-5xl font-light tracking-tighter md:text-7xl">
          <span ref={countRef}>0</span>
        </div>
      </div>
    </div>
  );
}
```

---

## 7. Nuages de particules 3D Three.js (`ParticleMorph.tsx`)

Reproduit l'effet signature de la section **04 | RESULTS** où des milliers de particules vert forêt s'assemblent au scroll pour former les chiffres clés **`49%`**, **`8X`** et **`$80K+`**.

```tsx
// src/components/canvas/ParticleMorph.tsx
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParticleMorphProps {
  text: string;
  color?: string;
}

function sampleTextCoordinates(text: string, count = 2400): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "500 135px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const validPixels: [number, number][] = [];

  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      const idx = (y * canvas.width + x) * 4;
      if (imageData[idx] > 128) {
        validPixels.push([
          (x - canvas.width / 2) * 0.015,
          -(y - canvas.height / 2) * 0.015,
        ]);
      }
    }
  }

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const pixel = validPixels[i % validPixels.length] || [0, 0];
    positions[i * 3] = pixel[0] + (Math.random() - 0.5) * 0.04;
    positions[i * 3 + 1] = pixel[1] + (Math.random() - 0.5) * 0.04;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
  }

  return positions;
}

export default function ParticleMorph({ text, color = "#1F6B4B" }: ParticleMorphProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const count = 2400;
    const targetPositions = sampleTextCoordinates(text, count);
    const startPositions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      startPositions[i] = prefersReducedMotion
        ? targetPositions[i]
        : (Math.random() - 0.5) * 8;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(startPositions), 3)
    );

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size: 0.032,
      transparent: true,
      opacity: 0.9,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top 85%",
      end: "top 35%",
      scrub: 1,
      onUpdate: (self) => {
        if (prefersReducedMotion) return;
        const posAttr = geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < count * 3; i++) {
          posAttr.array[i] =
            startPositions[i] + (targetPositions[i] - startPositions[i]) * self.progress;
        }
        posAttr.needsUpdate = true;
      },
    });

    let animId: number;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      if (!isVisible) return;
      if (!prefersReducedMotion) {
        points.rotation.y = Math.sin(Date.now() * 0.001) * 0.08;
      }
      renderer.render(scene, camera);
    };
    renderLoop();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      st.kill();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [text, color]);

  return (
    <div
      ref={mountRef}
      className="h-44 w-full md:h-56"
      role="img"
      aria-label={`Statistique animée ${text}`}
    />
  );
}
```

---

## 8. Diagramme radial interactif (`RadialEngine.tsx`)

Reproduit le schéma orbital central **DOE** entouré des 6 modules (`01/06` à `06/06`) de la section **03 | THE SOLUTION** (*the growth engine.*), avec bascule automatique en grille sur mobile.

```tsx
// src/components/ui/RadialEngine.tsx
"use client";

import { useState } from "react";
import { GROWTH_ENGINE_NODES } from "@/data/caseStudyData";

export default function RadialEngine() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative mx-auto my-16 flex max-w-4xl flex-col items-center justify-center">
      {/* Diagramme orbital Desktop */}
      <div className="relative hidden h-[520px] w-[520px] items-center justify-center md:flex">
        <div className="absolute inset-4 rounded-full border border-[#0B0F0D]/15" />
        <div className="absolute inset-20 rounded-full border border-dashed border-[#0B0F0D]/20 animate-ring-60s" />

        {/* Noyau central DOE */}
        <div className="z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#0E2A23] text-white shadow-xl">
          <span className="text-xs uppercase tracking-widest text-[#E5F075]">Core</span>
          <span className="text-2xl font-medium tracking-tight">DOE</span>
        </div>

        {/* 6 Modules positionnés autour du cercle */}
        {GROWTH_ENGINE_NODES.map((node, index) => {
          const angle = (index * 360) / GROWTH_ENGINE_NODES.length - 90;
          const rad = (angle * Math.PI) / 180;
          const radius = 215;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          const isActive = activeIndex === index;

          return (
            <button
              key={node.num}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className={`absolute w-44 rounded-xl border p-3.5 text-left transition-all duration-300 ${
                isActive
                  ? "scale-105 border-[#0E2A23] bg-[#0E2A23] text-white shadow-lg"
                  : "border-[#0B0F0D]/15 bg-[#F2EFE6] text-[#0B0F0D] hover:border-[#0E2A23]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] opacity-70">
                <span>{node.num}</span>
                {isActive && <span className="h-2 w-2 rounded-full bg-[#E5F075]" />}
              </div>
              <div className="mt-1 text-sm font-medium">{node.title}</div>
            </button>
          );
        })}
      </div>

      {/* Grille responsive Mobile */}
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
        {GROWTH_ENGINE_NODES.map((node, index) => (
          <button
            key={node.num}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              activeIndex === index
                ? "border-[#0E2A23] bg-[#0E2A23] text-white"
                : "border-[#0B0F0D]/15 bg-[#F3F5F0] text-[#0B0F0D]"
            }`}
          >
            <span className="font-mono text-xs opacity-70">{node.num}</span>
            <h4 className="mt-1 font-medium">{node.title}</h4>
            <p className="mt-1 text-xs opacity-80">{node.detail}</p>
          </button>
        ))}
      </div>

      {/* Panneau descriptif du nœud actif */}
      <div className="mt-6 w-full max-w-xl rounded-2xl border border-[#0B0F0D]/15 bg-[#F3F5F0] p-5 text-center">
        <span className="font-mono text-xs uppercase tracking-wider text-[#2F8A63]">
          {GROWTH_ENGINE_NODES[activeIndex].num} — {GROWTH_ENGINE_NODES[activeIndex].title}
        </span>
        <p className="mt-1 text-sm text-[#0B0F0D] md:text-base">
          {GROWTH_ENGINE_NODES[activeIndex].detail}
        </p>
      </div>
    </div>
  );
}
```

---

## 9. Page principale assemblée (`page.tsx`)

Ce fichier orchestre l'enchaînement complet : Preloader, Navbar sticky, Hero + KPIs, `01 | THE BRAND`, `02 | THE CHALLENGE`, `03 | THE SOLUTION`, `04 | RESULTS`, `05 | THE FOUNDERS` et `06 | WHAT'S NEXT` + Footer.

```tsx
// src/app/page.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "@/components/layout/Preloader";
import ParticleMorph from "@/components/canvas/ParticleMorph";
import RadialEngine from "@/components/ui/RadialEngine";
import {
  BRAND_PILLARS,
  CHALLENGE_ITEMS,
  FOUNDERS,
  HERO_METRICS,
  NAV_ITEMS,
} from "@/data/caseStudyData";

gsap.registerPlugin(ScrollTrigger);

export default function CymbiotikaCaseStudyPage() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-block").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-[#F2EFE6] text-[#0B0F0D]">
      <Preloader />

      {/* 1. NAVBAR STICKY */}
      <header className="sticky top-0 z-40 border-b border-[#0B0F0D]/12 bg-[#F2EFE6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#" className="text-sm font-medium tracking-tight">
            DOE <span className="mx-1.5 opacity-40">•</span> Cymbiotika
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs text-[#454C48] transition-colors hover:text-[#0B0F0D]"
              >
                <span className="mr-1 font-mono opacity-60">{item.num}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#footer"
            className="rounded-full bg-[#0E2A23] px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-105"
          >
            Work with DOE
          </a>
        </div>
      </header>

      {/* 2. HERO & MÉTRIQUES CLÉS */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pt-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0B0F0D]/15 px-3 py-1 text-xs uppercase tracking-widest">
              <span className="h-2 w-2 rounded-full bg-[#2F8A63] animate-status-blink" />
              Case Study
            </div>
            <h1 className="text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
              Where others failed, DOE delivered.
            </h1>
            <p className="mt-6 max-w-xl text-base text-[#454C48] md:text-lg">
              How DOE Media engineered a full-funnel growth system for Cymbiotika — scaling TikTok
              Shop, paid acquisition, and high-LTV subscriptions.
            </p>
            <div className="mt-8">
              <a
                href="#results"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B0F0D] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#0E2A23]"
              >
                See the results →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#0B0F0D]/10 bg-[#C1D0A6]/40 p-8">
              <span className="text-xs uppercase tracking-widest text-[#454C48]">
                [Remplacer par next/image — Visuel Éditorial Cymbiotika]
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-[#0B0F0D]/15 border-y border-[#0B0F0D]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {HERO_METRICS.map((kpi) => (
            <div key={kpi.value} className="py-6 md:px-8 first:md:pl-0">
              <div className="text-4xl font-light tracking-tight md:text-6xl">{kpi.value}</div>
              <p className="mt-2 text-sm text-[#454C48]">{kpi.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECTION 01 | THE BRAND */}
      <section id="brand" className="mx-auto max-w-7xl border-t border-[#0B0F0D]/12 px-6 py-24">
        <div className="reveal-block flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#454C48]">
          <span>01 | THE BRAND</span>
          <span>CYMBIOTIKA, SAN DIEGO</span>
        </div>
        <h2 className="reveal-block mt-8 max-w-4xl text-3xl font-light leading-tight md:text-5xl">
          Cymbiotika was built on a simple but radical idea: people deserve supplements they can
          actually trust.
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="reveal-block rounded-2xl border border-[#0B0F0D]/12 bg-[#F3F5F0] p-8"
            >
              <span className="font-mono text-xs text-[#2F8A63]">{pillar.num}</span>
              <h3 className="mt-3 text-xl font-medium">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#454C48]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SECTION 02 | THE CHALLENGE */}
      <section id="challenge" className="bg-[#0E2A23] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#E5F075]">
                02 | THE CHALLENGE
              </span>
              <h2 className="reveal-block mt-4 text-4xl font-light tracking-tight md:text-6xl">
                Every attempt stalled.
              </h2>
            </div>
            <svg
              className="h-14 w-14 text-[#E5F075] animate-star-24s"
              viewBox="0 0 64 64"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M32 0L36 28L64 32L36 36L32 64L28 36L0 32L28 28Z" />
            </svg>
          </div>

          <div className="mt-14 space-y-6">
            {CHALLENGE_ITEMS.map((item) => (
              <div
                key={item.tag}
                className="reveal-block flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-[#163F35]/70 p-8 md:flex-row md:items-center"
              >
                <span className="font-mono text-xs tracking-widest text-[#E5F075]">{item.tag}</span>
                <p className="max-w-2xl text-lg font-light text-white/90">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION 03 | THE SOLUTION */}
      <section id="solution" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#454C48]">
            03 | THE SOLUTION
          </span>
          <h2 className="reveal-block mt-3 text-4xl font-light tracking-tight md:text-6xl">
            the growth engine.
          </h2>
        </div>
        <RadialEngine />
      </section>

      {/* 6. SECTION 04 | RESULTS */}
      <section id="results" className="border-t border-[#0B0F0D]/12 bg-[#FAFAFA] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#454C48]">
            04 | RESULTS
          </span>
          <h2 className="reveal-block mt-3 text-4xl font-light tracking-tight md:text-6xl">
            Not just more customers. Better ones.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="rounded-2xl border border-[#0B0F0D]/12 bg-[#F2EFE6] p-6 text-center"
              >
                <ParticleMorph text={metric.value} color="#1F6B4B" />
                <p className="mt-2 text-sm font-medium text-[#0B0F0D]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SECTION 05 | THE FOUNDERS */}
      <section id="founders" className="mx-auto max-w-7xl px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-widest text-[#454C48]">
          05 | THE FOUNDERS
        </span>
        <h2 className="reveal-block mt-3 text-4xl font-light tracking-tight md:text-5xl">
          A world-class, industry-leading team.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.num}
              className="reveal-block rounded-2xl border border-[#0B0F0D]/12 bg-[#F3F5F0] p-8"
            >
              <span className="font-mono text-xs text-[#2F8A63]">{founder.num}</span>
              <h3 className="mt-2 text-2xl font-light">{founder.name}</h3>
              <p className="text-xs uppercase tracking-wider text-[#454C48]">{founder.role}</p>
              <p className="mt-6 text-sm italic text-[#0B0F0D]/80">“{founder.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SECTION 06 | WHAT'S NEXT & FOOTER */}
      <footer
        id="footer"
        className="relative overflow-hidden bg-[#0E2A23] pb-12 pt-24 text-white"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-dashed border-white/15 animate-ring-60s" />

        <div id="next" className="mx-auto max-w-7xl px-6">
          <div className="border-b border-white/15 pb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E5F075]">
              06 | WHAT&apos;S NEXT
            </span>
            <h2 className="mt-4 max-w-3xl text-4xl font-light tracking-tight md:text-6xl">
              A subscription flywheel that keeps on turning.
            </h2>
          </div>

          <div className="py-16">
            <div className="text-5xl font-light tracking-tighter md:text-8xl">
              DOE <span className="text-[#E5F075]">×</span> Cymbiotika
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 md:flex-row">
            <span>Copyright 2026, DOE Media.</span>
            <div className="flex gap-6">
              <a href="#brand" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="#brand" className="hover:text-white">
                Terms
              </a>
              <a href="#brand" className="hover:text-white">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
```

---

## 10. Bonnes pratiques Next.js, performance et accessibilité

- **Isolation Client / SSR :** Tous les composants manipulant `window`, `document`, `Lenis`, `ScrollTrigger` ou `THREE.WebGLRenderer` déclarent la directive `"use client"` et nettoient systématiquement leurs effets (`ctx.revert()`, `st.kill()`, `renderer.dispose()`).
- **Économie GPU avec `IntersectionObserver` :** Les boucles `requestAnimationFrame` des composants `ParticleMorph` sont mises en pause dès que la scène sort du viewport.
- **Optimisation des images (`next/image`) :** Utilisez `priority` uniquement sur la photographie du Hero et `loading="lazy"` sur les visuels de créas et portraits des fondateurs.
- **Accessibilité (`prefers-reduced-motion`) :** Les rotations CSS (`24s` et `60s`), le défilement fluide `Lenis`, l'overlay `Preloader` et l'interpolation des particules `Three.js` s'adaptent automatiquement si l'utilisateur active la réduction des animations système.