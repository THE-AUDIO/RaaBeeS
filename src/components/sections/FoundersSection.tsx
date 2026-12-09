import Reveal from "@/components/ui/Reveal";
import { FOUNDERS, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.founders;

export default function FoundersSection() {
  return (
    <section
      id="founders"
      aria-labelledby="founders-title"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
        {heading.num} | {heading.eyebrow}
      </span>
      <Reveal>
        <h2
          id="founders-title"
          className="mt-3 max-w-3xl font-display text-4xl font-light tracking-tight md:text-5xl"
        >
          {heading.title}
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {FOUNDERS.map((founder, index) => (
          <Reveal key={founder.num} delay={index * 100} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border border-line-dark bg-bg-surface-light p-8">
              <span className="font-mono text-xs text-accent-emerald-ink">{founder.num}</span>
              <figcaption className="mt-2">
                <h3 className="font-display text-2xl font-light">{founder.name}</h3>
                <p className="text-xs uppercase tracking-wider text-ink-muted">{founder.role}</p>
              </figcaption>
              <blockquote className="mt-6 text-sm italic text-ink-dark/80">
                “{founder.quote}”
              </blockquote>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
