import { NAV_ITEMS, SITE } from "@/data/caseStudyData";

function SectionLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Case study sections" className={className}>
      <ul className="flex items-center gap-6">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="whitespace-nowrap text-xs text-ink-muted transition-colors hover:text-ink-dark"
            >
              <span className="mr-1 font-mono opacity-60">{item.num}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-bg-light/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <a href="#top" className="text-sm font-medium tracking-tight">
          DOE <span className="mx-1.5 opacity-40">•</span> Cymbiotika
        </a>

        <SectionLinks className="hidden lg:block" />

        <a
          href={SITE.ctaHref}
          className="rounded-full bg-bg-dark px-4 py-2 text-xs font-medium text-ink-light transition-transform hover:scale-105"
        >
          {SITE.ctaLabel}
        </a>
      </div>

      <div className="overflow-x-auto border-t border-line-dark px-6 py-2 lg:hidden">
        <SectionLinks />
      </div>
    </header>
  );
}
