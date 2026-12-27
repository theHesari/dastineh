import { copy } from "@/copy";
import { Overview, PERIODS, type Period } from "@/features/admin/Overview";
import { requireTeam } from "@/features/auth/session";
import { Suspense } from "react";

type Search = Promise<Record<string, string | string[] | undefined>>;

async function Content({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const p = (await searchParams).period;
  const period: Period = (PERIODS as readonly string[]).includes(String(p)) ? (p as Period) : "30";
  return <Overview period={period} />;
}

// F-21.R3: the admin home — how the business is doing and what needs action.
export default function AdminHome({ searchParams }: { searchParams: Search }) {
  return <Suspense fallback={<h1>{copy.admin.nav.overview}</h1>}><Content searchParams={searchParams} /></Suspense>;
}
