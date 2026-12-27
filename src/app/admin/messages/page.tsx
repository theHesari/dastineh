import Link from "next/link";
import { listClosedWishes, listOpenWishes } from "@/api/wishes";
import { copy } from "@/copy";
import { ui } from "@/features/admin/styles";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";
import { ClosedWishTable, WishTable } from "@/features/team/WishTable";

type Search = Promise<Record<string, string | string[] | undefined>>;
const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });
const M = copy.ops.messages;

async function Queue({ searchParams }: { searchParams: Search }) {
  await requireTeam();
  const closed = (await searchParams).tab === "closed";
  return (
    <>
      <nav className={ui.chips} aria-label={copy.admin.nav.messages}>
        <Link className={ui.chip} href="/admin/messages" aria-current={!closed ? "true" : undefined}>{M.open}</Link>
        <Link className={ui.chip} href="/admin/messages?tab=closed" aria-current={closed ? "true" : undefined}>{M.closed}</Link>
      </nav>
      {closed
        ? <ClosedWishTable wishes={(await listClosedWishes()).map((w) => ({ id: w.id, kind: w.kind, body: w.body, reply: w.reply, by: w.by, date: date.format(w.doneAt), at: +w.doneAt }))} />
        : <WishTable wishes={(await listOpenWishes()).map(({ createdAt, ...w }) => ({ ...w, date: date.format(createdAt), at: +createdAt }))} />}
    </>
  );
}

// F-18.R17, F-21.R17: open messages to act on (with a note when closing), and the closed ones.
export default function MessagesPage({ searchParams }: { searchParams: Search }) {
  return <TeamPage title={copy.admin.nav.messages}><Queue searchParams={searchParams} /></TeamPage>;
}
