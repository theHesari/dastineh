"use server";
import { cookies } from "next/headers";
import { saveWish } from "@/api/wishes";
import { validateWish, type WishErrors } from "./validate";

export type WishState = { status?: "saved" | "limited"; errors?: WishErrors; values?: { body: string; phone: string } };

// F-02.R13: anyone may ask; an anonymous cookie id caps it at five a day (same cookie as reports, F-15).
export async function sendWish(_prev: WishState, form: FormData): Promise<WishState> {
  const values = { body: String(form.get("body") ?? "").slice(0, 400), phone: String(form.get("phone") ?? "").slice(0, 30) };
  const result = validateWish(form);
  if (!result.ok) return { errors: result.errors, values };
  const jar = await cookies();
  let requester = jar.get("dastineh_rid")?.value;
  if (!requester) {
    requester = crypto.randomUUID();
    jar.set("dastineh_rid", requester, { maxAge: 60 * 60 * 24 * 365, sameSite: "lax", httpOnly: true, path: "/" });
  }
  const status = await saveWish(requester, result.wish);
  return status === "saved" ? { status } : { status, values };
}
