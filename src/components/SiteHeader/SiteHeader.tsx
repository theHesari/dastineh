import Link from "next/link";
import type { ReactNode } from "react";
import { copy } from "@/copy";
import { cn } from "@/lib/utils";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { Seal } from "../Seal/Seal";

type Props = {
  switchLink?: { href: string; label: string };
  cart?: ReactNode;
  account?: ReactNode;
  // The section links row (a <SectionLinks>); artist: the accent becomes indigo.
  nav?: ReactNode;
  side?: "buyer" | "artist";
};

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
// Phones: icons only — the first label inside each action link is read by screen readers alone (a badge such as the
// basket count stays). Icons are 24px here (the ! wins over the button's own 20px).
const actions = "flex items-center gap-1 [&_svg]:size-6! max-sm:[&_a>span:first-of-type]:sr-only";

// DESIGN-SYSTEM §6 header: a 64px row (seal + «دستینه» at the start; search, basket, account at the end), then the
// section links in small; one 1px sand rule under both. Phones: one row, and the links scroll sideways.
// switchLink: the quiet link to the other side (stone, ink on hover); goes through /go/* so the choice is remembered.
export function SiteHeader({ switchLink, cart, account, nav, side }: Props) {
  const c = copy.common;
  return (
    <header className={cn("border-b border-sand bg-paper", side === "artist" && "side-artist")}>
      <div className="container flex h-(--header-h) items-center justify-between gap-4">
        <Link className={cn("inline-flex min-h-12 min-w-0 items-center gap-2 text-ink no-underline", ring)} href="/">
          <Seal label={c.name} size={32} />
          <span className="font-display text-lead leading-none font-extrabold max-sm:text-body" aria-hidden="true">{c.name}</span>
        </Link>
        <div className={actions}>
          <Link className={cn("inline-grid size-12 place-items-center text-ink", ring)} href="/search" aria-label={c.nav.search}>
            <Icon name="search" size={24} />
          </Link>
          {cart ?? <Button variant="text" icon="cart" href="/cart">{c.nav.cart}</Button>}
          {account ?? <Button variant="text" icon="user" href="/sign-in">{c.nav.signIn}</Button>}
        </div>
      </div>
      {(nav || switchLink) && (
        <nav className="container flex items-center justify-between gap-6 overflow-x-auto [scrollbar-width:none] max-sm:justify-start" aria-label={c.nav.sections}>
          {nav ?? <span />}
          {switchLink && (
            <Link
              className="flex min-h-12 flex-none items-center border-y-2 border-transparent text-small leading-[1.7] whitespace-nowrap text-stone no-underline hover:text-ink hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
              href={switchLink.href}
              prefetch={false}
            >
              {switchLink.label}
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
