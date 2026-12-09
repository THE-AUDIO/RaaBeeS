import { HERO_COPY, HERO_METRICS } from "@/data/caseStudyData";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pt-20">
      <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line-dark px-3 py-1 text-xs uppercase tracking-widest">
            <span
              className="h-2 w-2 rounded-full bg-accent-emerald animate-status-blink"
              aria-hidden="true"
            />
            {HERO_COPY.eyebrow}
          </div>

          <h1
            id="hero-title"
            className="font-display text-5xl font-light leading-[1.02] tracking-tight md:text-7xl"
          >
            {HERO_COPY.title}
          </h1>

          <p className="mt-6 max-w-xl text-base text-ink-muted md:text-lg">
            {HERO_COPY.description}
          </p>

          <div className="mt-8">
            <a
              href={HERO_COPY.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-ink-dark px-6 py-3 text-sm font-medium text-ink-light transition-colors hover:bg-bg-dark"
            >
              {HERO_COPY.ctaLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            role="img"
            aria-label={HERO_COPY.visualLabel}
            className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl border border-line-dark bg-accent-sage/40 p-8"
          >
            <div className="relative h-64 w-52">
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-6 rounded-xl bg-bg-dark shadow-lg"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-3 rounded-xl bg-accent-sage shadow-xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-end rounded-xl bg-accent-lime p-4 shadow-2xl"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-dark">
                  Cymbiotika
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark md:grid-cols-3 md:divide-x md:divide-y-0">
        {HERO_METRICS.map((kpi) => (
          <div key={kpi.value} className="py-6 md:px-8 md:first:pl-0 md:last:pr-0">
            <div className="font-display text-4xl font-light tracking-tight md:text-6xl">
              {kpi.value}
            </div>
            <p className="mt-2 text-sm text-ink-muted">{kpi.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
