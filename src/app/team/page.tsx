import { requireTeam } from "@/features/auth/session";
import { TeamNav } from "@/features/team/TeamNav";
import { TeamPage } from "@/features/team/TeamPage";

async function Home() {
  await requireTeam();
  return <TeamNav />;
}

export default function TeamHome() {
  return <TeamPage><Home /></TeamPage>;
}
