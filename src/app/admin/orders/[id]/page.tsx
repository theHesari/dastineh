import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getOrderDetail } from "@/api/adminDetails";
import { OrderDetailView } from "@/features/admin/OrderDetailView";
import { requireTeam } from "@/features/auth/session";

async function Order({ params }: { params: Promise<{ id: string }> }) {
  await requireTeam();
  const id = Number((await params).id);
  const order = Number.isSafeInteger(id) ? await getOrderDetail(id) : null;
  if (!order) notFound();
  return <OrderDetailView order={order} />;
}

// F-21.R13: one order.
export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}><Order params={params} /></Suspense>;
}
