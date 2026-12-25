// A work as entered by an artist (F-11), after validation.
export type NewWork = {
  title: string; price: number; category: string; description: string | null; materials: string | null;
  dimensions: string | null; stock: number; occasions: string[]; alt: string | null;
};
