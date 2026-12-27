import { Suspense } from "react";
import { SectionLinks } from "@/components/SiteHeader/SectionLinks";
import { SiteHeader as Header } from "@/components/SiteHeader/SiteHeader";
import { AccountLink } from "@/features/auth/AccountLink";
import { artistSections, buyerSections } from "@/features/site/sections";
import { CartLink } from "./CartLink";

type Props = Omit<React.ComponentProps<typeof Header>, "cart" | "account" | "nav">;

async function BuyerLinks() {
  return <SectionLinks links={await buyerSections()} />;
}

// The site header with the live cart count and account link (client islands). The side comes from the switch link,
// as before: a link to /go/shop means an artist page, to /go/sell a buyer page; pages without one show no section row.
export function SiteHeader(props: Props) {
  const side = props.side ?? (props.switchLink?.href === "/go/shop" ? "artist" : props.switchLink ? "buyer" : undefined);
  const nav = side === "artist" ? <SectionLinks links={artistSections} />
    : side === "buyer" ? <Suspense fallback={<SectionLinks links={[]} />}><BuyerLinks /></Suspense> : undefined;
  return <Header {...props} side={side} nav={nav} cart={<CartLink />} account={<AccountLink />} />;
}
