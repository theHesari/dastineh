import type { Token } from "./palette";

const channel = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrastRatio = (fg: string, bg: string) => {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};

// BRAND-SPEC §5 "Verified contrast": the only text/background pairs allowed.
export const ALLOWED_TEXT_PAIRS: ReadonlyArray<[Token, Token]> = [
  ["ink", "paper"], ["ink", "cream"], ["ink", "sand"],
  ["stone", "paper"], ["stone", "cream"], ["stone", "sand"],
  ["seal", "paper"], ["seal", "cream"], ["seal", "sand"],
  ["indigo", "paper"], ["indigo", "cream"], ["indigo", "sand"],
  ["paper", "seal"], ["paper", "seal-dark"], ["paper", "indigo"], ["paper", "indigo-dark"], ["paper", "ink"],
  ["seal", "seal-tint"], ["ink", "seal-tint"], ["stone", "seal-tint"],
  ["indigo", "indigo-tint"], ["ink", "indigo-tint"], ["stone", "indigo-tint"],
  ["success", "paper"], ["warning", "paper"], ["error", "paper"],
  ["success", "success-bg"], ["warning", "warning-bg"], ["error", "error-bg"],
];

export const BORDER_PAIRS: ReadonlyArray<[Token, Token]> = [
  ["dust", "paper"], ["dust", "cream"], ["stone", "sand"],
];
