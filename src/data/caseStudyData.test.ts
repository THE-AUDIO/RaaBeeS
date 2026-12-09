import { describe, expect, it } from "vitest";
import {
  BRAND_PILLARS,
  CHALLENGE_ITEMS,
  FOUNDERS,
  FOOTER_COPY,
  GROWTH_ENGINE_NODES,
  HERO_METRICS,
  NAV_ITEMS,
  SECTION_HEADINGS,
} from "./caseStudyData";

const nonEmpty = (value: string) => value.trim().length > 0;

describe("contenu du case study", () => {
  it("expose 6 ancres de navigation uniques", () => {
    expect(NAV_ITEMS).toHaveLength(6);
    expect(new Set(NAV_ITEMS.map((item) => item.id)).size).toBe(6);
    expect(new Set(NAV_ITEMS.map((item) => item.num)).size).toBe(6);
    expect(NAV_ITEMS.every((item) => nonEmpty(item.label))).toBe(true);
  });

  it("conserve 3 KPIs complets", () => {
    expect(HERO_METRICS).toHaveLength(3);
    expect(
      HERO_METRICS.every((metric) => nonEmpty(metric.value) && nonEmpty(metric.label))
    ).toBe(true);
  });

  it("décrit 3 piliers de marque", () => {
    expect(BRAND_PILLARS).toHaveLength(3);
    expect(
      BRAND_PILLARS.every(
        (pillar) => nonEmpty(pillar.title) && nonEmpty(pillar.description)
      )
    ).toBe(true);
  });

  it("décrit 3 défis", () => {
    expect(CHALLENGE_ITEMS).toHaveLength(3);
    expect(CHALLENGE_ITEMS.every((item) => nonEmpty(item.tag) && nonEmpty(item.text))).toBe(
      true
    );
  });

  it("expose 6 nœuds de croissance numérotés xx/06", () => {
    expect(GROWTH_ENGINE_NODES).toHaveLength(6);
    GROWTH_ENGINE_NODES.forEach((node, index) => {
      expect(node.num).toBe(`0${index + 1}/06`);
    });
  });

  it("liste 3 fondateurs avec citation", () => {
    expect(FOUNDERS).toHaveLength(3);
    expect(
      FOUNDERS.every((founder) => nonEmpty(founder.name) && nonEmpty(founder.quote))
    ).toBe(true);
  });

  it("définit un titre pour chaque section", () => {
    const headings = Object.values(SECTION_HEADINGS);
    expect(headings).toHaveLength(6);
    expect(new Set(headings.map((heading) => heading.num)).size).toBe(6);
    expect(headings.every((heading) => nonEmpty(heading.title))).toBe(true);
  });

  it("expose des liens de footer exploitables", () => {
    expect(FOOTER_COPY.links.length).toBeGreaterThan(0);
    expect(FOOTER_COPY.links.every((link) => link.href.startsWith("#"))).toBe(true);
  });
});
