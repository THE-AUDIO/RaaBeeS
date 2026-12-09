import Reveal from "@/components/ui/Reveal";
import FlywheelRing from "@/components/canvas/FlywheelRing";
import { FOOTER_COPY, SECTION_HEADINGS } from "@/data/caseStudyData";

const heading = SECTION_HEADINGS.next;

export default function SiteFooter() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-bg-dark pb-12 pt-24 text-ink-light"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-dashed border-line-light animate-ring-60s"
      />
      <FlywheelRing className="pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[420px] opacity-80 md:block" />

      <div id="next" className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="border-b border-line-light pb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-accent-lime">
            {heading.num} | {heading.eyebrow}
          </span>
          <Reveal>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-light tracking-tight md:text-6xl">
              {heading.title}
            </h2>
          </Reveal>
        </div>

        <div className="py-16">
          <p className="font-display text-5xl font-light tracking-tighter md:text-8xl">
            DOE <span className="text-accent-lime">×</span> Cymbiotika
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-line-light pt-8 text-xs text-ink-light-muted md:flex-row">
          <span>{FOOTER_COPY.copyright}</span>
          <nav aria-label="Legal">
            <ul className="flex gap-6">
              {FOOTER_COPY.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors hover:text-ink-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
