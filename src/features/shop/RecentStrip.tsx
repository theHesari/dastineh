import { listRecentWorks } from "@/api/works";
import { ListingStrip } from "@/components/ListingStrip/ListingStrip";
import { copy } from "@/copy";

export async function RecentStrip() {
  return <ListingStrip id="works" title={copy.home.strip} listings={await listRecentWorks(4)} />;
}
