// All user-facing Persian strings (TECHNICAL-SPEC §8). New strings need a translation-quality review.
import { artist } from "./artist";
import { cart } from "./cart";
import { checkout } from "./checkout";
import { common } from "./common";
import { home } from "./home";
import { report } from "./report";
import { search } from "./search";
import { sell } from "./sell";

export const copy = { common, home, search, sell, artist, cart, checkout, report } as const;
