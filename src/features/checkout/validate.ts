import { provinces } from "@/copy/provinces";
import { toLatinDigits } from "@/lib/digits";
import { normalizePhone } from "@/lib/phone";
import type { NewAddress } from "@/types/address";

export type AddressField = "recipient" | "phone" | "province" | "city" | "street" | "postalCode";
export type AddressErrors = Partial<Record<AddressField, "required" | "invalid">>;

const LIMITS = { recipient: 80, city: 60, street: 300 } as const;
const text = (form: FormData, key: string) => String(form.get(key) ?? "").replace(/\s+/g, " ").trim();

// F-09.R2: every field is required; phone is an Iranian mobile, postal code 10 digits, province from the list.
export function validateAddress(form: FormData) {
  const errors: AddressErrors = {};
  const recipient = text(form, "recipient");
  const city = text(form, "city");
  const street = text(form, "street");
  const province = text(form, "province");
  const phoneRaw = text(form, "phone");
  const postalRaw = toLatinDigits(text(form, "postalCode")).replace(/[\s-]/g, "");
  for (const [key, value] of [["recipient", recipient], ["city", city], ["street", street]] as const) {
    if (!value) errors[key] = "required";
    else if (value.length > LIMITS[key]) errors[key] = "invalid";
  }
  if (!(provinces as readonly string[]).includes(province)) errors.province = "required";
  const phone = normalizePhone(phoneRaw);
  if (!phone) errors.phone = phoneRaw ? "invalid" : "required";
  if (!/^\d{10}$/.test(postalRaw)) errors.postalCode = postalRaw ? "invalid" : "required";
  if (Object.keys(errors).length) return { ok: false, errors } as const;
  const address: NewAddress = { recipient, phone: phone!, province, city, street, postalCode: postalRaw };
  return { ok: true, address } as const;
}
