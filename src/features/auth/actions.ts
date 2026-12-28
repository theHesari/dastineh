"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getOwnAbout } from "@/api/artists";
import { createSession, deleteSession, requestCode, verifyCode } from "@/api/auth";
import { normalizePhone } from "@/lib/phone";
import { SESSION_COOKIE, clientIp, getCurrentUser, safeNext } from "./session";

export type SignInState = {
  step: "phone" | "code";
  phone?: string;
  needName?: boolean; // asked only after a correct code, so the form never reveals whether a number has an account
  name?: string; // kept across retries: React resets the form after each submit
  code?: string;
  devCode?: string;
  error?: "phone" | "rate" | "wrong" | "expired" | "tries" | "name";
};

const ip = async () => clientIp((await headers()).get("x-forwarded-for"));

export async function sendCode(_prev: SignInState, form: FormData): Promise<SignInState> {
  const phone = normalizePhone(String(form.get("phone") ?? ""));
  if (!phone) return { step: "phone", error: "phone" };
  const r = await requestCode(phone, await ip());
  if (!r.ok) return { step: "phone", phone, error: r.reason };
  return { step: "code", phone, devCode: "devCode" in r ? r.devCode : undefined };
}

export async function confirmCode(prev: SignInState, form: FormData): Promise<SignInState> {
  const phone = String(form.get("phone") ?? "");
  const r = await verifyCode(phone, String(form.get("code") ?? ""), String(form.get("name") ?? "") || undefined);
  if (!r.ok && r.reason === "name") {
    // Correct code for a new number: ask for a name (an error only if they already left it empty once).
    return { ...prev, step: "code", needName: true, code: String(form.get("code") ?? ""), error: prev.needName ? "name" : undefined };
  }
  if (!r.ok) return { ...prev, step: "code", error: r.reason, name: String(form.get("name") ?? "") };
  const token = await createSession(r.userId);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30, secure: process.env.NODE_ENV === "production",
  });
  redirect(await firstStop(r.userId, safeNext(form.get("next"))));
}

// F-11.R2: someone heading for the first work without a story yet goes straight to the story step. Landing on
// /dashboard/works/new and being redirected from there would teach the browser's router that this address leads to
// the story step, and it would replay that on the way back from it (no request is made) — the artist could never
// reach the first-work screen without reloading.
async function firstStop(userId: string, next: string) {
  if (!next.startsWith("/dashboard/works/new")) return next;
  return (await getOwnAbout(userId))?.bio ? next : "/dashboard/about";
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await deleteSession(token);
  jar.delete(SESSION_COOKIE);
  redirect("/");
}

// One action for the whole flow; the submit button's intent picks the step.
export async function signIn(prev: SignInState, form: FormData): Promise<SignInState> {
  const intent = form.get("intent");
  if (intent === "change") return { step: "phone" };
  if (intent === "send" || intent === "resend") return sendCode(prev, form);
  return confirmCode(prev, form);
}

// Header account link: only whether someone is signed in (no personal data to the client).
export async function whoAmI() {
  return { signedIn: Boolean(await getCurrentUser()) };
}
