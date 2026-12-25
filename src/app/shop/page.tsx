import { ListingStrip } from "@/components/ListingStrip/ListingStrip";
import { ShopHero } from "@/components/ShopHero/ShopHero";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { copy } from "@/copy";
import { listings } from "@/fixtures/listings";

export default function ShopLanding() {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main>
        <ShopHero />
        <ListingStrip title={copy.home.strip} listings={listings} />
      </main>
    </>
  );
}
