import { listHiddenWorks, listOpenReports, listResolvedReports } from "@/api/teamReports";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { ReportTables } from "@/features/team/ReportTables";
import { TeamPage } from "@/features/team/TeamPage";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Queue() {
  await requireTeam();
  const [reports, hidden, resolved] = await Promise.all([listOpenReports(), listHiddenWorks(), listResolvedReports()]);
  return (
    <ReportTables
      reports={reports.map(({ latest, ...r }) => ({ ...r, latest: date.format(latest), at: +latest }))}
      hiddenWorks={hidden.map(({ hiddenAt, ...h }) => ({ ...h, hidden: date.format(hiddenAt), at: +hiddenAt }))}
      resolved={resolved.map(({ at, ...r }) => ({ ...r, date: date.format(at), at: +at }))}
    />
  );
}

export default function ReportsPage() {
  return <TeamPage title={copy.team.nav.reports}><Queue /></TeamPage>;
}
