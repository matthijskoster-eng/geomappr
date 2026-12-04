import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "@/lib/contrast";
import { parseTokens, resolveToken } from "@/lib/tokens";

const tokens = parseTokens(readFileSync(join(__dirname, "tokens.css"), "utf8"));
const c = (name: string) => {
  const v = resolveToken(tokens, `--color-${name}`);
  if (!v) throw new Error(`Token --color-${name} ontbreekt`);
  return v;
};

describe("brandkleuren", () => {
  it.each([
    ["navy-900", "#10243a"],
    ["blue-500", "#2878f0"],
    ["teal-400", "#45d6d0"],
    ["amber-400", "#ffbf69"],
    ["cloud", "#f4f7fa"],
    ["white", "#ffffff"],
    ["slate-500", "#65758b"],
    ["success-500", "#16865d"],
    ["error-500", "#d94b4b"],
    ["warning-500", "#d99526"],
  ])("%s is exact %s", (name, hex) => {
    expect(c(name).toLowerCase()).toBe(hex);
  });
});

describe("typeschaal", () => {
  it.each([
    ["h1", 36],
    ["h2", 28],
    ["h3", 22],
    ["h4", 18],
    ["body", 16],
    ["small", 14],
    ["caption", 12],
  ])("%s is %ipx", (step, px) => {
    expect(parseFloat(tokens[`--text-${step}`]) * 16).toBe(px);
  });
});

describe("layout", () => {
  it("spacing-basis is 4px", () => {
    expect(tokens["--spacing"]).toBe("0.25rem");
  });
  it.each([
    ["tablet", 640],
    ["desktop", 1024],
    ["wide", 1440],
  ])("breakpoint %s is %ipx", (name, px) => {
    expect(parseFloat(tokens[`--breakpoint-${name}`]) * 16).toBe(px);
  });
});

// WCAG 2.2 AA: tekst ≥ 4,5:1, UI-onderdelen en focusindicatoren ≥ 3:1.
describe("contrast (WCAG 2.2 AA)", () => {
  const text: [string, string][] = [
    ["fg", "canvas"],
    ["fg", "surface"],
    ["fg-muted", "canvas"],
    ["fg-muted", "surface"],
    ["fg-subtle", "surface"],
    ["fg-link", "canvas"],
    ["fg-link", "surface"],
    ["fg-inverse", "surface-inverse"],
    ["fg-on-accent", "teal-400"],
    ["fg-on-accent", "amber-400"],
    ["fg-on-accent", "surface-accent"],
    ["fg-on-accent", "surface-highlight"],
    ["action-fg", "action"],
    ["action-fg", "action-hover"],
    ["action-fg", "action-active"],
    ["action", "action-subtle"],
    ["fg", "action-subtle-hover"],
    ["disabled-fg", "surface"],
    ["success-fg", "success-subtle"],
    ["success-fg", "surface"],
    ["error-fg", "error-subtle"],
    ["error-fg", "surface"],
    ["warning-fg", "warning-subtle"],
    ["warning-fg", "surface"],
    ["info-fg", "info-subtle"],
  ];
  it.each(text)("tekst %s op %s ≥ 4,5:1", (fg, bg) => {
    expect(contrastRatio(c(fg), c(bg))).toBeGreaterThanOrEqual(4.5);
  });

  const ui: [string, string][] = [
    ["line-strong", "surface"],
    ["line-strong", "canvas"],
    ["focus", "surface"],
    ["focus", "canvas"],
    ["focus-inverse", "surface-inverse"],
    ["success", "surface"],
    ["error", "surface"],
  ];
  it.each(ui)("UI-onderdeel %s op %s ≥ 3:1", (fg, bg) => {
    expect(contrastRatio(c(fg), c(bg))).toBeGreaterThanOrEqual(3);
  });
});
