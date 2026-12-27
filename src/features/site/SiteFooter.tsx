import { Suspense } from "react";
import { SiteFooter as Footer, type FooterColumn } from "@/components/SiteFooter/SiteFooter";
import { copy } from "@/copy";
import { buyerSections } from "./sections";

const f = copy.common.footer;
const sec = copy.common.sections;

// Only routes that exist: the types of work and occasions, the parts of /sell, home and the visitor's account
// (the basket and the way to the other side live in the header).
const columns = (shop: FooterColumn["links"]): FooterColumn[] => [
  { title: f.shop, links: shop },
  { title: f.sell, links: [{ href: "/sell#sell-process", label: sec.process }, { href: "/sell#sell-terms", label: f.terms }, { href: "/sell#ask", label: sec.questions }] },
  { title: copy.common.name, links: [{ href: "/", label: copy.common.home }, { href: "/dashboard", label: copy.common.nav.account }] },
];

async function WithSections() {
  const shop = (await buyerSections()).map(({ href, label }) => ({ href, label }));
  return <Footer columns={columns(shop)} />;
}

// The public layout's footer; the shop column waits for the types of work (the rest of the page never does).
export function SiteFooter() {
  return <Suspense fallback={<Footer columns={columns([{ href: "/search", label: f.allWorks }])} />}><WithSections /></Suspense>;
}
