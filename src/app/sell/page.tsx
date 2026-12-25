import { SellPitch } from "@/components/SellPitch/SellPitch";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";

export default function SellLanding() {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/shop", label: copy.sell.switchToShop }} />
      <main>
        <SellPitch />
      </main>
    </>
  );
}
