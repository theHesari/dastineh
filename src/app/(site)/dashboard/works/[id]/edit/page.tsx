import { notFound } from "next/navigation";
import { getOwnWork } from "@/api/ownWorks";
import { listCategories, listOccasions } from "@/api/taxonomy";
import { copy } from "@/copy";
import { requireUser } from "@/features/auth/session";
import { FormHead, FormPage } from "@/features/dashboard/FormPage";
import { formatToman } from "@/lib/money";
import { DeleteWork } from "@/features/works/DeleteWork";
import { WorkForm } from "@/features/works/WorkForm";

const text = (v: string | number | null) => (v === null ? "" : String(v));

// F-12.R24: the artist's own work, prefilled in the add-work form. Someone else's work (or a removed one) is «not found».
async function EditWork({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/dashboard/works/${encodeURIComponent(id)}/edit`);
  const [work, categories, occasions] = await Promise.all([getOwnWork(user.id, id), listCategories(), listOccasions({ includeInactive: true })]);
  if (!work) notFound();
  const values = Object.fromEntries((["title", "price", "category", "description", "materials", "dimensions", "stock", "alt"] as const)
    .map((k) => [k, k === "price" ? formatToman(work.price) : text(work[k])]));
  const E = copy.artist.edit;
  return (
    <>
      <FormHead title={E.title} sub={E.sub} />
      <WorkForm categories={categories} occasions={occasions} work={{ id: work.id, values, occasions: work.occasions, imageUrl: work.imageUrl, imageAlt: work.alt ?? work.title }} />
      <div><DeleteWork workId={work.id} /></div>
    </>
  );
}

export default function EditWorkPage({ params }: { params: Promise<{ id: string }> }) {
  return <FormPage><EditWork params={params} /></FormPage>;
}
