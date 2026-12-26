import { listAddresses } from "@/api/addresses";
import { requireUser } from "@/features/auth/session";
import { CheckoutFlow } from "./CheckoutFlow";

// Runtime data (session, addresses) — rendered inside Suspense by the page.
export async function Checkout() {
  const user = await requireUser("/checkout");
  return <CheckoutFlow initial={await listAddresses(user.id)} />;
}
