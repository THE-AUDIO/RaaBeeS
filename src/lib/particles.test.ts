import { describe, expect, it } from "vitest";
import { computeTextScale } from "./particles";

describe("computeTextScale", () => {
  it("limite la largeur au cadre", () => {
    const scale = computeTextScale(2, 0.5);
    expect(scale * 2).toBeCloseTo(2.4, 5);
  });

  it("limite la hauteur au cadre", () => {
    const scale = computeTextScale(1, 10);
    expect(scale * 10).toBeCloseTo(1.5, 5);
  });

  it("préserve le ratio largeur/hauteur", () => {
    const scale = computeTextScale(3, 1);
    expect(scale * 3).toBeCloseTo(2.4, 5);
    expect(scale * 1).toBeCloseTo(0.8, 5);
  });

  it("retourne 0 pour des bornes vides", () => {
    expect(computeTextScale(0, 10)).toBe(0);
    expect(computeTextScale(10, 0)).toBe(0);
    expect(computeTextScale(0, 0)).toBe(0);
  });

  it("accepte des cibles personnalisées", () => {
    const scale = computeTextScale(2, 2, 4, 4);
    expect(scale * 2).toBeCloseTo(4, 5);
  });
});
