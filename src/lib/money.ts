import { toLatinDigits } from "./digits";

const MAX_TOMAN = 1_000_000_000;
const toman = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

export const formatToman = (amount: number) => toman.format(amount);

// Accepts Persian, Arabic-Indic or Latin digits, with ٬ , ، or spaces as separators.
export const parseToman = (input: string): number | null => {
  // Also strips invisible bidi marks that come with text pasted from other Persian sites.
  const raw = toLatinDigits(input).replace(/[\s٬,،\u200e\u200f\u061c\u200c]/g, "");
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return value >= 1 && value <= MAX_TOMAN ? value : null;
};
