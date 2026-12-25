import { HomeHero } from "@/components/HomeHero/HomeHero";
import { ListingStrip } from "@/components/ListingStrip/ListingStrip";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { copy } from "@/copy";
import { listings } from "@/fixtures/listings";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomeHero />
        <ListingStrip title={copy.home.strip} listings={listings} />
      </main>
    </>
  );
}
