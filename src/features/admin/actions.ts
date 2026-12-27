"use server";
import { revalidatePath } from "next/cache";
import { setOrderStatus, type OrderStatus } from "@/api/adminLists";
import { setFeatured } from "@/api/curation";
import { setWorkHidden } from "@/api/teamReports";
import { requireTeam } from "@/features/auth/session";

const STATUSES: OrderStatus[] = ["awaiting_payment", "paid", "shipped", "delivered", "cancelled", "returned"];
const isStatus = (v: unknown): v is OrderStatus => STATUSES.includes(v as OrderStatus);

// F-21.R8: move an order one step along (or cancel one awaiting payment). A stale screen changes nothing.
export async function moveOrder(form: FormData) {
  await requireTeam();
  const id = Number(form.get("id"));
  const from = form.get("from"), to = form.get("to");
  if (!Number.isSafeInteger(id) || !isStatus(from) || !isStatus(to)) return;
  await setOrderStatus(id, from, to);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

// F-21.R9: hide or show a work everywhere; feature or unfeature it on /shop.
export async function toggleWork(form: FormData) {
  await requireTeam();
  const id = String(form.get("id") ?? "");
  const what = form.get("what");
  if (!id) return;
  if (what === "hide" || what === "show") await setWorkHidden(id, what === "hide");
  if (what === "feature" || what === "unfeature") await setFeatured(id, what === "feature");
  revalidatePath("/admin/works");
}
