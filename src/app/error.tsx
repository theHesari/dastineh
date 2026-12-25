"use client";
import { ErrorNotice } from "@/features/app/ErrorNotice";
import { SiteHeader } from "@/features/cart/SiteHeader";

export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <>
      <SiteHeader />
      <ErrorNotice retry={retry} />
    </>
  );
}
