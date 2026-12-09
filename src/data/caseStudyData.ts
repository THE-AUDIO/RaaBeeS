export interface NavItem {
  id: string;
  num: string;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface BrandPillar {
  num: string;
  title: string;
  description: string;
}

export interface ChallengeItem {
  tag: string;
  text: string;
}

export interface GrowthEngineNode {
  num: string;
  title: string;
  detail: string;
}

export interface Founder {
  num: string;
  name: string;
  role: string;
  quote: string;
}

export const NAV_ITEMS = [
  { id: "brand", num: "01", label: "Brand" },
  { id: "challenge", num: "02", label: "Challenge" },
  { id: "solution", num: "03", label: "Solution" },
  { id: "results", num: "04", label: "Results" },
  { id: "founders", num: "05", label: "Founders" },
  { id: "next", num: "06", label: "Next" },
] as const satisfies readonly NavItem[];

export const HERO_METRICS = [
  { value: "49%", label: "Q4 revenue growth, year-over-year" },
  { value: "8X", label: "Net subscriber growth" },
  { value: "$80K+", label: "Weekly TikTok Shop GMV in 10 weeks" },
] as const satisfies readonly HeroMetric[];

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
] as const satisfies readonly BrandPillar[];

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
] as const satisfies readonly ChallengeItem[];

export const GROWTH_ENGINE_NODES = [
  { num: "01/06", title: "TikTok Shop", detail: "Creator affiliate engine & GMV Max scaling" },
  { num: "02/06", title: "Subscription LTV", detail: "Bundle architecture & retention cohorts" },
  { num: "03/06", title: "Meta", detail: "Persona-driven creative & full-funnel acquisition" },
  { num: "04/06", title: "Google & Bing", detail: "High-intent search capture & brand defense" },
  {
    num: "05/06",
    title: "Creative & landing pages",
    detail: "Custom persona listicles & advertorials",
  },
  { num: "06/06", title: "Email & lifecycle", detail: "Automated post-purchase & replenishment flows" },
] as const satisfies readonly GrowthEngineNode[];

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
] as const satisfies readonly Founder[];

export interface SectionHeading {
  num: string;
  eyebrow: string;
  title: string;
  meta?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const SITE = {
  name: "DOE Media",
  brand: "Cymbiotika",
  ctaLabel: "Work with DOE",
  ctaHref: "#footer",
} as const;

export const HERO_COPY = {
  eyebrow: "Case Study",
  title: "Where others failed, DOE delivered.",
  description:
    "How DOE Media engineered a full-funnel growth system for Cymbiotika — scaling TikTok Shop, paid acquisition, and high-LTV subscriptions.",
  ctaLabel: "See the results",
  ctaHref: "#results",
  visualLabel: "Cymbiotika editorial visual (placeholder)",
} as const;

export const SECTION_HEADINGS = {
  brand: {
    num: "01",
    eyebrow: "THE BRAND",
    meta: "CYMBIOTIKA, SAN DIEGO",
    title:
      "Cymbiotika was built on a simple but radical idea: people deserve supplements they can actually trust.",
  },
  challenge: {
    num: "02",
    eyebrow: "THE CHALLENGE",
    title: "Every attempt stalled.",
  },
  solution: {
    num: "03",
    eyebrow: "THE SOLUTION",
    title: "the growth engine.",
  },
  results: {
    num: "04",
    eyebrow: "RESULTS",
    title: "Not just more customers. Better ones.",
  },
  founders: {
    num: "05",
    eyebrow: "THE FOUNDERS",
    title: "A world-class, industry-leading team.",
  },
  next: {
    num: "06",
    eyebrow: "WHAT'S NEXT",
    title: "A subscription flywheel that keeps on turning.",
  },
} as const satisfies Record<string, SectionHeading>;

export const FOOTER_COPY = {
  copyright: "Copyright 2026, DOE Media.",
  links: [
    { label: "Privacy Policy", href: "#brand" },
    { label: "Terms", href: "#brand" },
    { label: "Accessibility", href: "#brand" },
  ],
} as const satisfies { copyright: string; links: readonly FooterLink[] };

export type NavItemId = (typeof NAV_ITEMS)[number]["id"];
export type HeroMetricValue = (typeof HERO_METRICS)[number]["value"];
export type GrowthEngineNodeTitle = (typeof GROWTH_ENGINE_NODES)[number]["title"];
