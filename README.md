# RaaBeeS — Cymbiotika × DOE Media

Reproduction de l'étude de cas éditoriale **Cymbiotika × DOE Media** : page Next.js
(App Router) avec preloader `0 → 100`, défilement fluide Lenis, nuages de particules
Three.js et diagramme radial interactif.

La direction artistique et les spécifications détaillées sont dans
[`documentation.md`](./documentation.md). Les règles d'ingénierie sont dans
[`AGENT.md`](./AGENT.md).

## Stack

| Domaine | Choix |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Langage | TypeScript strict |
| Styles | Tailwind CSS 4 + tokens CSS |
| Animation | GSAP 3.12.5 + ScrollTrigger |
| Scroll | Lenis 1.1.20 (synchro `gsap.ticker`) |
| 3D | Three.js 0.169.0 |
| Gestionnaire de paquets | pnpm |

## Démarrage

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Scripts

```bash
pnpm dev          # serveur de développement
pnpm build        # build de production
pnpm start        # serveur de production
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
pnpm test         # tests unitaires Vitest

bash scripts/check-quality.sh                       # typecheck + lint + test
bash scripts/check-quality.sh --fast <fichiers…>    # vérification ciblée
bash scripts/install-hooks.sh                       # hooks Git locaux
```

## Structure

```text
src/
├── app/                    # layout, page, tokens globaux
├── components/
│   ├── canvas/             # scènes Three.js (ParticleMorph, FlywheelRing)
│   ├── layout/             # Preloader
│   ├── providers/          # SmoothScroll (Lenis + GSAP)
│   ├── sections/           # sections éditoriales server-first
│   └── ui/                 # Reveal, RadialEngine, MarqueeTicker
└── data/                   # contenus et métriques du case study
```

## Accessibilité & performance

- `prefers-reduced-motion` respecté : Lenis, preloader, rotations CSS, particules.
- Navigation clavier, `:focus-visible`, `aria-*` et contrastes vérifiés.
- Boucles `requestAnimationFrame` coupées hors viewport (`IntersectionObserver`).
- Nettoyage systématique des effets GSAP, Lenis et WebGL au démontage.
- `next/font` auto-hébergé (Inter), pas de requête Google manuelle.

## Assets

Les visuels éditoriaux et la police **Neue Haas Display** ne sont pas fournis.
Les emplacements utilisent des placeholders stylés et Inter comme repli. Pour activer
Neue Haas : déposer les `.woff2` dans `public/fonts/` puis remplacer `Inter` par
`next/font/local` dans `src/app/layout.tsx`.
