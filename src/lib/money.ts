import { toLatinDigits } from "./digits";

const MAX_TOMAN = 1_000_000_000;
const toman = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

export const formatToman = (amount: number) => toman.format(amount);

// Accepts Persian, Arabic-Indic or Latin digits, with ٬ , ، or spaces as separators.
export const parseToman = (input: string): number | null => {
  const raw = toLatinDigits(input).replace(/[\s٬,،]/g, "");
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  return value <= MAX_TOMAN ? value : null;
};
