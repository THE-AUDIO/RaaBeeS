# AGENT.md — Règles d'ingénierie du projet

Ce fichier est le contrat de travail de tout agent (ou humain) qui modifie ce dépôt.
Il est la source de vérité pour le workflow, les conventions et les garde-fous.
La direction artistique et les spécifications d'implémentation détaillées vivent dans
[`documentation.md`](./documentation.md).

## 1. Contexte

Reproduction de l'étude de cas **Cymbiotika × DOE Media** : page éditoriale Next.js
(App Router) avec preloader `0 → 100`, défilement fluide Lenis, nuages de particules
Three.js et diagramme radial interactif.

État du dépôt : la spécification est écrite, **l'application Next.js n'est pas encore
scaffoldée**. Les commandes ci-dessous sont donc les **commandes cibles** : le script
`scripts/check-quality.sh` ne lance que les scripts réellement présents dans
`package.json` et se contente d'un message explicite tant que l'app n'existe pas.

## 2. Stack et commandes

| Domaine | Choix |
| --- | --- |
| Framework | Next.js 15+ (App Router), React 19, `src/` |
| Langage | TypeScript **strict** |
| Styles | Tailwind CSS 4 + tokens CSS de `documentation.md` |
| Animation | GSAP `3.12.5` + `ScrollTrigger` |
| Scroll | Lenis `1.1.20` (synchro `gsap.ticker`) |
| 3D | Three.js `0.169.0` (+ `@types/three`) |
| Icônes | `lucide-react` |
| Gestionnaire de paquets | **pnpm** (fallback auto : npm / yarn / bun si le lockfile l'impose) |

```bash
pnpm install            # dépendances
pnpm dev                # serveur de développement
pnpm lint               # ESLint
pnpm typecheck          # tsc --noEmit
pnpm build              # build de production
pnpm test               # tests (à brancher quand il y en aura)

bash scripts/check-quality.sh          # vérifications complètes (typecheck, lint, tests)
bash scripts/check-quality.sh --fast <fichiers…>   # vérification ciblée
bash scripts/install-hooks.sh          # (ré)installe les hooks Git
```

## 3. Workflow obligatoire : Explore → Plan → Code → Commit

1. **EXPLORE** — lire l'arborescence, `package.json`, la config et les fichiers concernés.
   Une question courte uniquement si une ambiguïté bloque réellement la décision.
2. **PLAN** — annoncer les fichiers impactés, les choix d'architecture et les risques,
   puis **attendre validation** avant de modifier du code applicatif.
   Exception : micro-changement explicitement demandé par l'utilisateur.
3. **CODE** — incréments petits, modulaires, typés, conformes aux conventions existantes.
4. **COMMIT** — résumer le travail, lister les fichiers créés/modifiés, indiquer les
   vérifications lancées (et celles qui ont échoué ou n'ont pas pu tourner), proposer
   un message **Conventional Commits**.

## 4. Clean Code

- **SRP** : un composant = une responsabilité ; la logique métier ne vit pas dans le JSX.
- **DRY sans abstraction prématurée** : dupliquer deux fois vaut mieux qu'une abstraction spéculative.
- Fonctions courtes et lisibles, nommage explicite (pas d'abréviations opaques).
- Gestion propre des erreurs et des cas limites (vide, chargement, erreur, absence d'API).
- Aucun code mort, aucun `console.log` / `debugger` laissé en place, aucun import inutilisé.
- Les données de contenu vivent dans `src/data/`, pas en dur dans les composants.

## 5. TypeScript / Next.js

- `strict: true` ; viser aussi `noUncheckedIndexedAccess` et `noImplicitOverride`.
- **`any` interdit** : utiliser `unknown` + validation, génériques ou unions discriminées.
- Séparation stricte : UI (`components/`), données (`data/`), effets/canvas (`components/canvas/`).
- `"use client"` uniquement sur les feuilles qui en ont besoin (hooks, `window`, WebGL) :
  ne jamais transformer un layout ou une page entière en composant client sans nécessité.
- `next/image` pour les visuels ; `priority` réservé au visuel du Hero, `loading="lazy"` ailleurs.
- Métadonnées SEO dans `layout.tsx` (`metadata`), pas de `<head>` manuel.

## 6. Accessibilité

- `aria-*` cohérents et exacts : un élément décoratif est `aria-hidden="true"`,
  une scène canvas porte `role="img"` + `aria-label` décrivant l'information.
- Tout élément interactif est un vrai `<button>` / `<a>`, atteignable au clavier,
  avec un `:focus-visible` perceptible.
- Contrastes vérifiés sur les trois fonds (`#F2EFE6`, `#FAFAFA`, `#0E2A23`).
- **`prefers-reduced-motion` obligatoire** : Lenis, preloader, particules, rotations CSS.

## 7. Performance

- Boucles `requestAnimationFrame` coupées hors viewport (`IntersectionObserver`).
- `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
- Éviter les re-renders inutiles : état local minimal, pas de state dérivé, pas de contexte
  global par animation.
- Pas de nouvelle dépendance sans justification explicite dans le plan.

## 8. Sécurité

- Aucun secret en dur, aucune clé dans le code ou dans un fichier versionné.
- Rien de sensible dans une variable `NEXT_PUBLIC_*` (tout y est public).
- `.env*` jamais commité (`.env.example` autorisé).
- Validation des entrées côté serveur avant tout usage externe.

## 9. Points de vigilance récurrents

| Piège | Garde-fou | Vérification |
| --- | --- | --- |
| Fuite d'effet GSAP / ScrollTrigger | `gsap.context(...)` + `ctx.revert()` ; `st.kill()` pour chaque trigger créé à la main | relire chaque `useEffect` avant commit |
| Fuite WebGL au démontage / HMR | `geometry.dispose()`, `material.dispose()`, `renderer.dispose()`, retirer le `<canvas>` du DOM | idem |
| `lenis.destroy()` oublié | cleanup du provider `SmoothScroll` + `gsap.ticker.remove(...)` | idem |
| Listeners / timers / observers orphelins | `removeEventListener`, `clearTimeout`, `clearInterval`, `observer.disconnect()` | idem |
| rAF permanent qui consomme le GPU | pause via `IntersectionObserver` quand la scène sort du viewport | test visuel + onglet Performance |
| `gsap.registerPlugin` / import GSAP côté serveur | déclarer les plugins dans un module client uniquement | `pnpm build` ne doit produire aucun accès `window` au SSR |
| `ScrollTrigger` désynchronisé de Lenis | `lenis.on("scroll", ScrollTrigger.update)` + ticker unique | scroll manuel |
| Animations ignorant la réduction de mouvement | early-return sur `matchMedia("(prefers-reduced-motion: reduce)")` | test avec l'option OS activée |
| Layout shift des polices | `next/font` (self-hosted, `display: swap`), jamais de `<link>` Google manuel | Lighthouse CLS |
| Hydration mismatch | pas de `Math.random()` / `Date.now()` dans le rendu ; uniquement dans les effets | console du navigateur |
| `document` / `window` au niveau module | déplacer l'accès dans `useEffect` | `pnpm build` |
| Type `any` de contournement | `unknown` + garde de type, ou type explicite | `pnpm typecheck` + relecture du diff |
| `console.log` de debug oublié | hook `pre-commit` + `scripts/staged-guard.sh` | commit bloqué |

## 10. Hooks Git

Les hooks sont versionnés dans `.githooks/` (aucune dépendance npm : pas de husky) et
activés par `core.hooksPath`, une configuration **locale au clone**.

| Hook | Rôle |
| --- | --- |
| `pre-commit` | `scripts/staged-guard.sh` (fichiers `.env`, fichiers > 1 Mo, secrets, `console.log`/`debugger`) puis ESLint ciblé sur les fichiers TS/JS stagés (si ESLint est installé et configuré) + rappel de checklist. |
| `commit-msg` | impose le format Conventional Commits (`feat(scope): sujet`, ≤ 72 caractères ; `Merge`/`Revert`/`fixup!`/`squash!` tolérés). |
| `pre-push` | exécute `scripts/check-quality.sh` : `typecheck`, `lint`, `test` s'ils existent. |

- Installation (idempotente) : `bash scripts/install-hooks.sh`.
- Fichiers stagés / déplacés en masse : `SKIP_HOOKS=1 git commit …` est toléré en local
  **à condition de lancer `bash scripts/check-quality.sh` manuellement ensuite**.
- `git commit --no-verify` est réservé aux urgences justifiées dans le message de commit.
- N'ajouter **pas** husky tant que `core.hooksPath` pointe sur `.githooks/` : choisir l'un ou l'autre.

### Auto-vérification de l'agent (après chaque modification de fichier)

Le harnais agent ne fournit pas de hook d'édition ; la boucle est donc manuelle et
obligatoire :

1. Relire le diff : pas de `any`, pas de `console.log`, pas de secret, pas de code mort.
2. `bash scripts/check-quality.sh --fast <fichiers modifiés>` dès que l'app existe.
3. Composant à effet : cleanup complet + `prefers-reduced-motion` (cf. tableau §9).
4. Composant UI : `aria-*`, clavier, contraste, `"use client"` au bon niveau.
5. Rapporter explicitement ce qui a été vérifié, et ce qui n'a pas pu l'être.

## 11. Definition of Done

- [ ] Le comportement demandé fonctionne, rien de plus n'a été ajouté.
- [ ] `pnpm typecheck` et `pnpm lint` passent (ou absence de script documentée).
- [ ] Effets nettoyés, réduction de mouvement respectée, accessibilité vérifiée.
- [ ] Aucun secret, aucun `console.log`, aucun code mort.
- [ ] Message de commit en Conventional Commits, fichiers listés dans le résumé.
