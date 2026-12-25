// Remembered buyer/artist path (TECHNICAL-SPEC §9).
export const PATH_COOKIE = "dastineh_path";
export const PATH_MAX_AGE = 60 * 60 * 24 * 365;

export type UserPath = "shop" | "sell";

export const isUserPath = (v: unknown): v is UserPath => v === "shop" || v === "sell";
