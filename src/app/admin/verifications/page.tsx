import { listVerifications } from "@/api/verification";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";
import { VerificationTable } from "@/features/team/VerificationTable";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Queue() {
  await requireTeam();
  const rows = (await listVerifications()).map(({ updatedAt, ...r }) => ({ ...r, updated: updatedAt ? date.format(updatedAt) : "—", at: updatedAt ? +updatedAt : 0 }));
  return <VerificationTable rows={rows} />;
}

export default function VerificationsPage() {
  return <TeamPage title={copy.team.nav.verifications}><Queue /></TeamPage>;
}
