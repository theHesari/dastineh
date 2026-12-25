// All user-facing Persian strings (TECHNICAL-SPEC §8). New strings need a translation-quality review.
import { artist } from "./artist";
import { checkout } from "./checkout";
import { common } from "./common";
import { home } from "./home";
import { sell } from "./sell";

export const copy = { common, home, sell, artist, checkout } as const;
