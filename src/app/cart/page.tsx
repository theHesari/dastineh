import { CartView } from "@/components/CartView/CartView";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { copy } from "@/copy";

export default function CartPage() {
  return (
    <>
      <SiteHeader switchLink={{ href: "/go/sell", label: copy.home.switchToSell }} />
      <main className="container" style={{ gap: "var(--s-6)", paddingBlock: "var(--s-7)" }}>
        <h1>{copy.cart.title}</h1>
        <CartView />
      </main>
    </>
  );
}
