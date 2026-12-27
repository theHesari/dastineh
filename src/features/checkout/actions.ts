"use server";
import { addAddress, deleteAddress, listAddresses } from "@/api/addresses";
import { placeOrder } from "@/api/orders";
import { requireUser } from "@/features/auth/session";
import type { Address } from "@/types/address";
import { validateAddress, type AddressErrors } from "./validate";

export type SaveState = { errors?: AddressErrors; limit?: boolean; values?: Record<string, string>; saved?: { id: string; addresses: Address[] } };

const FIELDS = ["recipient", "phone", "province", "city", "street", "postalCode"];

// F-09.R2: the user comes from the session; ids from the browser are only ever matched within it.
export async function saveAddress(_prev: SaveState, form: FormData): Promise<SaveState> {
  const user = await requireUser("/checkout");
  const result = validateAddress(form);
  const values = Object.fromEntries(FIELDS.map((k) => [k, String(form.get(k) ?? "").slice(0, 400)]));
  if (!result.ok) return { errors: result.errors, values };
  const added = await addAddress(user.id, result.address);
  if (!added.ok) return { limit: true, values };
  return { saved: { id: added.id, addresses: await listAddresses(user.id) } };
}

export async function removeAddress(id: unknown): Promise<Address[]> {
  const user = await requireUser("/checkout");
  if (typeof id === "string") await deleteAddress(user.id, id);
  return listAddresses(user.id);
}

// F-09.R12: «پرداخت» records the order (awaiting payment) before the payment-unavailable page. Inputs are untrusted.
export async function recordOrder(addressId: unknown, lines: unknown): Promise<number | null> {
  const user = await requireUser("/checkout");
  return typeof addressId === "string" ? placeOrder(user.id, addressId, lines) : null;
}
