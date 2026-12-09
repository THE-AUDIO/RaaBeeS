import Reveal from "@/components/ui/Reveal";
import { BRAND_PILLARS, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.brand;

export default function BrandSection() {
  return (
    <section
      id="brand"
      aria-labelledby="brand-title"
      className="mx-auto max-w-7xl border-t border-line-dark px-6 py-24"
    >
      <Reveal className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
        <span>
          {heading.num} | {heading.eyebrow}
        </span>
        <span>{heading.meta}</span>
      </Reveal>

      <Reveal>
        <h2
          id="brand-title"
          className="mt-8 max-w-4xl font-display text-3xl font-light leading-tight tracking-tight md:text-5xl"
        >
          {heading.title}
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {BRAND_PILLARS.map((pillar, index) => (
          <Reveal key={pillar.num} delay={index * 100} className="h-full">
            <article className="h-full rounded-2xl border border-line-dark bg-bg-surface-light p-8">
              <span className="font-mono text-xs text-accent-emerald-ink">{pillar.num}</span>
              <h3 className="mt-3 text-xl font-medium">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pillar.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
