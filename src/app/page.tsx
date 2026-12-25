import { ChooserDoors } from "@/components/ChooserDoors/ChooserDoors";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

// Returning visitors never see this page: src/proxy.ts sends them to their landing.
export default function Chooser() {
  return (
    <>
      <SiteHeader />
      <main>
        <ChooserDoors />
      </main>
    </>
  );
}
