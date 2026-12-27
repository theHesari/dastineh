import { listOpenWishes } from "@/api/wishes";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";
import { WishTable } from "@/features/team/WishTable";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Queue() {
  await requireTeam();
  const wishes = await listOpenWishes();
  return <WishTable wishes={wishes.map(({ createdAt, ...w }) => ({ ...w, date: date.format(createdAt) }))} />;
}

export default function WishesPage() {
  return <TeamPage title={copy.wish.team.title}><Queue /></TeamPage>;
}
