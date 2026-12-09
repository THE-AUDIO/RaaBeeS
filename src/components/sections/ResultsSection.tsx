import Reveal from "@/components/ui/Reveal";
import { HERO_METRICS, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.results;

export default function ResultsSection() {
  return (
    <section
      id="results"
      aria-labelledby="results-title"
      className="border-t border-line-dark bg-bg-alt py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          {heading.num} | {heading.eyebrow}
        </span>
        <Reveal>
          <h2
            id="results-title"
            className="mt-3 font-display text-4xl font-light tracking-tight md:text-6xl"
          >
            {heading.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {HERO_METRICS.map((metric, index) => (
            <Reveal key={metric.value} delay={index * 100} className="h-full">
              <article className="h-full rounded-2xl border border-line-dark bg-bg-light p-6 text-center">
                <div
                  role="img"
                  aria-label={`${metric.value} — ${metric.label}`}
                  className="flex h-44 items-center justify-center md:h-56"
                >
                  <span className="font-display text-6xl font-light tracking-tight text-accent-emerald md:text-7xl">
                    {metric.value}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-ink-dark">{metric.label}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
