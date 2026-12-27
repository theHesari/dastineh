import { Button } from "@/components/Button/Button";
import { Notice } from "@/components/Notice/Notice";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { SiteFooter } from "@/features/site/SiteFooter";
import { copy } from "@/copy";

export default function NotFound() {
  const n = copy.common.notFound;
  return (
    <>
      <SiteHeader />
      <Notice illustration="lost" title={n.title} body={n.body} actions={<Button href="/">{n.home}</Button>} />
      <SiteFooter />
    </>
  );
}
