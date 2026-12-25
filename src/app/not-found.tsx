import { Button } from "@/components/Button/Button";
import { Notice } from "@/components/Notice/Notice";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { copy } from "@/copy";

export default function NotFound() {
  const n = copy.common.notFound;
  return (
    <>
      <SiteHeader />
      <Notice title={n.title} body={n.body} actions={<Button href="/">{n.home}</Button>} />
    </>
  );
}
