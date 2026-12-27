// Product Spec §B: the two plans — percent of each sale Dastineh keeps, and the monthly fee in Toman.
export const COMMISSION = { studio: 10, pro: 4 } as const;
export const PLAN_FEE = { studio: 490_000, pro: 1_490_000 } as const;
export type Plan = keyof typeof COMMISSION;
