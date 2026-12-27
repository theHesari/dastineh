import { getOwnWork } from "@/api/ownWorks";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { getCurrentUser } from "@/features/auth/session";

// F-12.R24: on their own product page the artist gets «ویرایش این کار»; everyone else sees nothing here.
export async function OwnerEdit({ workId }: { workId: string }) {
  const user = await getCurrentUser();
  if (!user || !(await getOwnWork(user.id, workId))) return null;
  return <div><Button variant="secondary" href={`/dashboard/works/${workId}/edit`}>{copy.artist.edit.onPage}</Button></div>;
}
