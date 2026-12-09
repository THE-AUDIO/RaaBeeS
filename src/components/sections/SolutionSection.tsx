import Reveal from "@/components/ui/Reveal";
import RadialEngine from "@/components/ui/RadialEngine";
import { SECTION_HEADINGS } from "@/data/caseStudyData";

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

      <div className="mt-16">
        <Reveal>
          <RadialEngine />
        </Reveal>
      </div>
    </section>
  );
}
