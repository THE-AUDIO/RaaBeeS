export default function Home() {
  return (
    <main className="min-h-screen bg-bg-light text-ink-dark">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-10 md:px-12">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          DOE Media — Case Study
        </p>

        <div>
          <h1 className="max-w-3xl font-display text-4xl font-light leading-tight tracking-tight md:text-6xl">
            Cymbiotika × DOE Media
          </h1>
          <p className="mt-4 max-w-xl text-sm text-ink-muted md:text-base">
            Design tokens, typography and case study data are in place.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-muted">
          <span
            className="h-2 w-2 rounded-full bg-accent-emerald animate-status-blink"
            aria-hidden="true"
          />
          Foundations ready
        </div>
      </div>
    </main>
  );
}
