"use client";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { ErrorNotice } from "@/features/app/ErrorNotice";
import { AccountLink } from "@/features/auth/AccountLink";
import { CartLink } from "@/features/cart/CartLink";

// A client boundary: the header without its server-loaded section links.
export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <>
      <SiteHeader cart={<CartLink />} account={<AccountLink />} />
      <ErrorNotice retry={retry} />
    </>
  );
}
