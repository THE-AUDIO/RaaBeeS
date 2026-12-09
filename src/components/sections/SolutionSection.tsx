import Reveal from "@/components/ui/Reveal";
import { GROWTH_ENGINE_NODES, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.solution;

export default function SolutionSection() {
  return (
    <section
      id="solution"
      aria-labelledby="solution-title"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          {heading.num} | {heading.eyebrow}
        </span>
        <Reveal>
          <h2
            id="solution-title"
            className="mt-3 font-display text-4xl font-light tracking-tight md:text-6xl"
          >
            {heading.title}
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 max-w-4xl">
        <div className="rounded-3xl border border-line-dark bg-bg-surface-light p-6 md:p-10">
          <div className="mb-8 flex justify-center">
            <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-bg-dark text-ink-light shadow-xl">
              <span className="text-[10px] uppercase tracking-widest text-accent-lime">Core</span>
              <span className="font-display text-2xl">DOE</span>
            </div>
          </div>

          <Reveal>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {GROWTH_ENGINE_NODES.map((node) => (
                <li
                  key={node.num}
                  className="h-full rounded-xl border border-line-dark bg-bg-light p-4"
                >
                  <div className="font-mono text-[11px] text-ink-muted">{node.num}</div>
                  <h3 className="mt-1 text-sm font-medium">{node.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{node.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
