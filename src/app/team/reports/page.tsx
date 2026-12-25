import { listHiddenWorks, listOpenReports } from "@/api/teamReports";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { ReportTables } from "@/features/team/ReportTables";
import { TeamNav } from "@/features/team/TeamNav";
import { TeamPage } from "@/features/team/TeamPage";

const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Queue() {
  await requireTeam();
  const [reports, hidden] = await Promise.all([listOpenReports(), listHiddenWorks()]);
  return (
    <>
      <TeamNav />
      <ReportTables
        reports={reports.map(({ latest, ...r }) => ({ ...r, latest: date.format(latest) }))}
        hiddenWorks={hidden.map(({ hiddenAt, ...h }) => ({ ...h, hidden: date.format(hiddenAt) }))}
      />
    </>
  );
}

export default function ReportsPage() {
  return <TeamPage title={copy.team.nav.reports}><Queue /></TeamPage>;
}
