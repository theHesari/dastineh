import { Button } from "@/components/Button/Button";
import { Notice } from "@/components/Notice/Notice";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { copy } from "@/copy";

export default function PaymentUnavailable() {
  const p = copy.checkout.payment;
  return (
    <>
      <SiteHeader />
      <Notice
        illustration="waiting"
        title={p.title}
        body={p.body}
        actions={
          <>
            <Button href="/cart">{p.back}</Button>
            <Button variant="ghost" icon="arrow" href="/shop">{p.browse}</Button>
          </>
        }
      />
    </>
  );
}
