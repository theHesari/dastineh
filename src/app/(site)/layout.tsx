import type { ReactNode } from "react";
import { SiteFooter } from "@/features/site/SiteFooter";

// The public site (buyers and artists): every page ends with the footer. The admin app has its own frame.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
