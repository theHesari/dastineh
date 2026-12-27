import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUserOps } from "@/api/adminDetails";
import { UserOpsView } from "@/features/admin/UserOpsView";
import { requireTeam } from "@/features/auth/session";

async function User({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireTeam();
  const user = await getUserOps((await params).id);
  if (!user) notFound();
  return <UserOpsView user={user} self={user.id === me.id} />;
}

// F-21.R15: one user.
export default function UserOpsPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<div aria-busy="true" style={{ minHeight: 240 }} />}><User params={params} /></Suspense>;
}
