"use server";
import { getWorksByIds } from "@/api/works";

// Fresh titles and prices for the ids in a browser cart (F-08). Ids are untrusted: cap and type-check.
export async function loadCartWorks(ids: unknown) {
  const clean = Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string").slice(0, 100) : [];
  return getWorksByIds(clean);
}
