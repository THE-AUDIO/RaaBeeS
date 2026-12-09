import { GROWTH_ENGINE_NODES } from "@/data/caseStudyData";

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {GROWTH_ENGINE_NODES.map((node) => (
        <li
          key={node.num}
          className="flex items-center gap-8 whitespace-nowrap pr-8 font-mono text-[11px] uppercase tracking-[0.2em]"
        >
          <span>{node.title}</span>
          <span aria-hidden="true" className="text-ink-dark/50">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function MarqueeTicker() {
  return (
    <div className="marquee overflow-hidden border-y border-line-dark bg-accent-lime py-3 text-ink-dark">
      <div className="animate-marquee flex w-max">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
