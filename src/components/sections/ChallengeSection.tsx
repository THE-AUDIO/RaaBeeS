import Reveal from "@/components/ui/Reveal";
import { CHALLENGE_ITEMS, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.challenge;

export default function ChallengeSection() {
  return (
    <section
      id="challenge"
      aria-labelledby="challenge-title"
      className="bg-bg-dark py-24 text-ink-light"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent-lime">
              {heading.num} | {heading.eyebrow}
            </span>
            <Reveal>
              <h2
                id="challenge-title"
                className="mt-4 font-display text-4xl font-light tracking-tight md:text-6xl"
              >
                {heading.title}
              </h2>
            </Reveal>
          </div>

          <svg
            className="h-14 w-14 shrink-0 text-accent-lime animate-star-24s"
            viewBox="0 0 64 64"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M32 0L36 28L64 32L36 36L32 64L28 36L0 32L28 28Z" />
          </svg>
        </div>

        <div className="mt-14 space-y-6">
          {CHALLENGE_ITEMS.map((item, index) => (
            <Reveal key={item.tag} delay={index * 100}>
              <article className="flex flex-col justify-between gap-4 rounded-2xl border border-line-light bg-bg-dark-alt/70 p-8 md:flex-row md:items-center">
                <span className="font-mono text-xs tracking-widest text-accent-lime">
                  {item.tag}
                </span>
                <p className="max-w-2xl text-lg font-light text-ink-light/90">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
