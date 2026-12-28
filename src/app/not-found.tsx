import { Button } from "@/components/Button/Button";
import { Notice } from "@/components/Notice/Notice";
import { SiteHeader } from "@/features/cart/SiteHeader";
import { SiteFooter } from "@/features/site/SiteFooter";
import { signOut } from "@/features/auth/actions";
import { copy } from "@/copy";

// F-21.R1: on the admin port a signed-in non-team account only ever sees this page, so it also offers «خروج».
const ADMIN = process.env.ADMIN_SITE === "on";

export default function NotFound() {
  const n = copy.common.notFound;
  const home = <Button href="/">{n.home}</Button>;
  const out = <form action={signOut}><Button type="submit" variant="secondary">{copy.admin.signOut}</Button></form>;
  return (
    <>
      <SiteHeader />
      <Notice illustration="lost" title={n.title} body={n.body} actions={ADMIN ? <>{home}{out}</> : home} />
      <SiteFooter />
    </>
  );
}
