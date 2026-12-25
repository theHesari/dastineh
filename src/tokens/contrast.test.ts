// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALLOWED_TEXT_PAIRS, BORDER_PAIRS, contrastRatio } from "./contrast";
import { palette } from "./palette";

describe("contrast", () => {
  it("computes the WCAG ratio of ink on paper", () => {
    expect(contrastRatio("#1F1A17", "#FFFFFF")).toBeCloseTo(17.24, 1);
  });

  it.each(ALLOWED_TEXT_PAIRS)("%s on %s is at least 4.5:1", (fg, bg) => {
    expect(contrastRatio(palette[fg], palette[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(BORDER_PAIRS)("border %s on %s is at least 3:1", (fg, bg) => {
    expect(contrastRatio(palette[fg], palette[bg])).toBeGreaterThanOrEqual(3);
  });

  it("dust is never a border on sand", () => {
    expect(contrastRatio(palette.dust, palette.sand)).toBeLessThan(3);
  });

  it("tokens.css matches the palette exactly", () => {
    const css = readFileSync("src/tokens/tokens.css", "utf8");
    for (const [token, hex] of Object.entries(palette)) {
      expect(css).toContain(`--${token}: ${hex};`);
    }
  });
});
