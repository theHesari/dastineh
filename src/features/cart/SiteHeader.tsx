import { SiteHeader as Header } from "@/components/SiteHeader/SiteHeader";
import { CartLink } from "./CartLink";

// The site header with the live cart count (a client island).
export function SiteHeader(props: Omit<React.ComponentProps<typeof Header>, "cart">) {
  return <Header {...props} cart={<CartLink />} />;
}
