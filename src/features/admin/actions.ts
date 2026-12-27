"use server";
import { revalidatePath } from "next/cache";
import { setOrderStatus, type OrderStatus } from "@/api/adminLists";
import { setFeatured } from "@/api/curation";
import { resolveReports, setWorkHidden } from "@/api/teamReports";
import { requireTeam } from "@/features/auth/session";
import { logActivity } from "@/api/activity";

const STATUSES: OrderStatus[] = ["awaiting_payment", "paid", "shipped", "delivered", "cancelled", "returned"];
const isStatus = (v: unknown): v is OrderStatus => STATUSES.includes(v as OrderStatus);

// F-21.R8: move an order one step along (or cancel one awaiting payment). A stale screen changes nothing and says so.
export async function moveOrder(id: unknown, from: unknown, to: unknown): Promise<boolean> {
  const user = await requireTeam();
  if (typeof id !== "number" || !Number.isSafeInteger(id) || !isStatus(from) || !isStatus(to)) return false;
  const done = await setOrderStatus(id, from, to, user.id); // writes the order history and the activity log
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  return done;
}

// F-21.R9: hide or show a work everywhere; feature or unfeature it on /shop.
export async function toggleWork(form: FormData) {
  const user = await requireTeam();
  const id = String(form.get("id") ?? "");
  const what = form.get("what");
  if (!id) return;
  if (what === "hide") await resolveReports(id, "hidden", user.id); // hides the work and closes its open reports (F-18.R4)
  if (what === "show") await setWorkHidden(id, false);
  if (what === "feature" || what === "unfeature") await setFeatured(id, what === "feature");
  if (what === "hide" || what === "show" || what === "feature" || what === "unfeature") await logActivity(user.id, "work", what, id);
  revalidatePath("/admin/works");
  revalidatePath("/admin/reports");
}
