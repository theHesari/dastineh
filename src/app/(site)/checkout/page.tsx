import { Suspense } from "react";
import { copy } from "@/copy";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { Checkout } from "@/features/checkout/Checkout";

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container page-center page-pad">
        <h1>{copy.checkout.title}</h1>
        <Suspense fallback={<div aria-busy="true" style={{ minHeight: 320 }} />}>
          <Checkout />
        </Suspense>
      </main>
    </>
  );
}
