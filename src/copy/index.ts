// All user-facing Persian strings (TECHNICAL-SPEC §8). New strings need a translation-quality review.
import { artist } from "./artist";
import { checkout } from "./checkout";
import { common } from "./common";
import { home } from "./home";

export const copy = { common, home, artist, checkout } as const;
