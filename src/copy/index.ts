// All user-facing Persian strings (TECHNICAL-SPEC §8). New strings need a translation-quality review.
import { about } from "./about";
import { admin } from "./admin";
import { artist } from "./artist";
import { auth } from "./auth";
import { cart } from "./cart";
import { checkout } from "./checkout";
import { dashboard } from "./dashboard";
import { common } from "./common";
import { home } from "./home";
import { occasions } from "./occasions";
import { ops } from "./ops";
import { report } from "./report";
import { search } from "./search";
import { team } from "./team";
import { verification } from "./verification";
import { sell } from "./sell";
import { shop } from "./shop";
import { ui } from "./ui";
import { wish } from "./wish";

export const copy = { about, admin, common, home, search, sell, shop, artist, auth, cart, checkout, dashboard, occasions, ops, report, team, ui, verification, wish } as const;
