import { notFound } from "next/navigation";
import { EXPORTS } from "@/api/adminExport";
import { requireTeam } from "@/features/auth/session";

// F-21.R19: /admin/export/{orders|sales|works|users} → a CSV download (team only; the proxy guards /admin too).
export async function GET(_req: Request, { params }: { params: Promise<{ kind: string }> }) {
  await requireTeam();
  const kind = (await params).kind;
  if (!(kind in EXPORTS)) notFound();
  const body = await EXPORTS[kind as keyof typeof EXPORTS]();
  const day = new Date().toISOString().slice(0, 10);
  return new Response(body, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="dastineh-${kind}-${day}.csv"` } });
}
