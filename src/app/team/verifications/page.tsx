import { listVerifications } from "@/api/verification";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { TeamNav } from "@/features/team/TeamNav";
import { TeamPage } from "@/features/team/TeamPage";
import { VerificationTable } from "@/features/team/VerificationTable";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Queue() {
  await requireTeam();
  const rows = (await listVerifications()).map(({ updatedAt, ...r }) => ({ ...r, updated: date.format(updatedAt) }));
  return (
    <>
      <TeamNav />
      <VerificationTable rows={rows} />
    </>
  );
}

export default function VerificationsPage() {
  return <TeamPage title={copy.team.nav.verifications}><Queue /></TeamPage>;
}
