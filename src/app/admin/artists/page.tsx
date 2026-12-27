import { listArtists } from "@/api/adminLists";
import { copy } from "@/copy";
import { ArtistsTable } from "@/features/admin/CatalogTables";
import { requireTeam } from "@/features/auth/session";
import { TeamPage } from "@/features/team/TeamPage";

async function Artists() {
  await requireTeam();
  return <ArtistsTable artists={await listArtists()} />;
}

export default function ArtistsPage() {
  return <TeamPage title={copy.admin.nav.artists}><Artists /></TeamPage>;
}
