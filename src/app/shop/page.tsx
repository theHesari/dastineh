import { Suspense } from "react";
import { ShopHero } from "@/components/ShopHero/ShopHero";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { copy } from "@/copy";
import { RecentStrip } from "@/features/shop/RecentStrip";
import { ShopChips } from "@/features/shop/ShopChips";

export default function ShopLanding() {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main>
        <ShopHero>
          <Suspense fallback={<div aria-busy="true" style={{ minHeight: 180 }} />}>
            <ShopChips />
          </Suspense>
        </ShopHero>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 400 }} />}>
          <RecentStrip />
        </Suspense>
      </main>
    </>
  );
}
