"use client";

import { useState } from "react";
import { GROWTH_ENGINE_NODES } from "@/data/caseStudyData";

const ORBIT_RADIUS = 215;

export default function RadialEngine() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = GROWTH_ENGINE_NODES[activeIndex] ?? GROWTH_ENGINE_NODES[0];

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-center">
      {/* Orbite desktop */}
      <div className="relative hidden h-[520px] w-[520px] items-center justify-center md:flex">
        <div aria-hidden="true" className="absolute inset-4 rounded-full border border-line-dark" />
        <div
          aria-hidden="true"
          className="absolute inset-20 rounded-full border border-dashed border-line-dark animate-ring-60s"
        />

        <div className="z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-bg-dark text-ink-light shadow-xl">
          <span className="text-xs uppercase tracking-widest text-accent-lime">Core</span>
          <span className="font-display text-2xl">DOE</span>
        </div>

        {GROWTH_ENGINE_NODES.map((node, index) => {
          const angle = (index * 360) / GROWTH_ENGINE_NODES.length - 90;
          const radians = (angle * Math.PI) / 180;
          const x = Math.cos(radians) * ORBIT_RADIUS;
          const y = Math.sin(radians) * ORBIT_RADIUS;
          const isActive = activeIndex === index;

          return (
            <button
              key={node.num}
              type="button"
              aria-pressed={isActive}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${
                  isActive ? 1.05 : 1
                })`,
              }}
              className={`absolute left-1/2 top-1/2 w-44 rounded-xl border p-3.5 text-left transition-[background-color,border-color,color,box-shadow,transform] duration-300 ${
                isActive
                  ? "border-bg-dark bg-bg-dark text-ink-light shadow-lg"
                  : "border-line-dark bg-bg-light text-ink-dark hover:border-bg-dark"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] opacity-70">
                <span>{node.num}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent-lime"
                  />
                )}
              </div>
              <div className="mt-1 text-sm font-medium">{node.title}</div>
            </button>
          );
        })}
      </div>

      {/* Grille responsive mobile */}
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
        {GROWTH_ENGINE_NODES.map((node, index) => {
          const isActive = activeIndex === index;

          return (
            <button
              key={node.num}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIndex(index)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                isActive
                  ? "border-bg-dark bg-bg-dark text-ink-light"
                  : "border-line-dark bg-bg-surface-light text-ink-dark"
              }`}
            >
              <span className="font-mono text-xs opacity-70">{node.num}</span>
              <h3 className="mt-1 font-medium">{node.title}</h3>
              <p className="mt-1 text-xs opacity-80">{node.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Détail du nœud actif */}
      <div
        aria-live="polite"
        className="mt-6 w-full max-w-xl rounded-2xl border border-line-dark bg-bg-surface-light p-5 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-wider text-accent-emerald-ink">
          {activeNode.num} — {activeNode.title}
        </span>
        <p className="mt-1 text-sm text-ink-dark md:text-base">{activeNode.detail}</p>
      </div>
    </div>
  );
}
