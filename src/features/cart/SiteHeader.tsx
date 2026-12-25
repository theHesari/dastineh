import { SiteHeader as Header } from "@/components/SiteHeader/SiteHeader";
import { AccountLink } from "@/features/auth/AccountLink";
import { CartLink } from "./CartLink";

// The site header with the live cart count and account link (client islands).
export function SiteHeader(props: Omit<React.ComponentProps<typeof Header>, "cart" | "account">) {
  return <Header {...props} cart={<CartLink />} account={<AccountLink />} />;
}
