"use client";
import { createColumnHelper } from "@tanstack/react-table";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/DataTable/DataTable";
import type { SortedFeatures } from "@/components/DataTable/features";
import { copy } from "@/copy";
import { reorderOccasion, saveOccasion, switchOccasion, toggleFeatured } from "./actions";
import { team } from "./styles";

export type OccasionRow = { slug: string; name: string; active: boolean };
export type CurationRow = { workId: string; title: string; artistName: string; featured: boolean };

const c = copy.team.curation;

function OccasionForm({ o }: { o: OccasionRow }) {
  const who = <span className="visually-hidden"> — {o.name}</span>;
  return (
    <div className={team.actions}>
      <form action={saveOccasion} className={team.decline}>
        <input type="hidden" name="slug" value={o.slug} />
        <label className="visually-hidden" htmlFor={`name-${o.slug}`}>{c.name} — {o.slug}</label>
        <Input id={`name-${o.slug}`} name="name" defaultValue={o.name} maxLength={40} className={team.input} />
        <Button type="submit" variant="text">{c.save}{who}</Button>
      </form>
      <form action={switchOccasion}>
        <input type="hidden" name="slug" value={o.slug} />
        <input type="hidden" name="active" value={o.active ? "0" : "1"} />
        <Button type="submit" variant="text">{o.active ? c.deactivate : c.activate}{who}</Button>
      </form>
      {(["up", "down"] as const).map((dir) => (
        <form key={dir} action={reorderOccasion}>
          <input type="hidden" name="slug" value={o.slug} />
          <input type="hidden" name="dir" value={dir} />
          <Button type="submit" variant="text">{c[dir]}{who}</Button>
        </form>
      ))}
    </div>
  );
}

const oh = createColumnHelper<SortedFeatures, OccasionRow>();
const occasionColumns = oh.columns([
  oh.accessor("slug", { header: c.slug, enableSorting: false, cell: ({ row }) => <code dir="ltr">{row.original.slug}</code> }),
  oh.accessor("active", { header: c.active, cell: ({ row }) => (row.original.active ? c.active : c.inactive) }),
  oh.display({ id: "edit", header: c.name, cell: ({ row }) => <OccasionForm key={`${row.original.name}-${row.original.active}`} o={row.original} /> }),
]);

const wh = createColumnHelper<SortedFeatures, CurationRow>();
const workColumns = wh.columns([
  wh.accessor("title", { header: copy.team.reports.work }),
  wh.accessor("artistName", { header: copy.team.columns.artist }),
  wh.display({
    id: "featured",
    header: copy.team.columns.actions,
    cell: ({ row }) => (
      <form action={toggleFeatured}>
        <input type="hidden" name="workId" value={row.original.workId} />
        <input type="hidden" name="featured" value={row.original.featured ? "0" : "1"} />
        <Button type="submit" variant="text">{row.original.featured ? c.unfeature : c.feature}<span className="visually-hidden"> — {row.original.title}</span></Button>
      </form>
    ),
  }),
]);

export function CurationTables({ occasions, works }: { occasions: OccasionRow[]; works: CurationRow[] }) {
  return (
    <>
      <section className={team.section} aria-labelledby="cur-occ"><h2 id="cur-occ">{c.occasions}</h2>
        <DataTable data={occasions} columns={occasionColumns} caption={c.occasions} empty={copy.team.empty} />
      </section>
      <section className={team.section} aria-labelledby="cur-works"><h2 id="cur-works">{c.works}</h2>
        <DataTable data={works} columns={workColumns} caption={c.works} empty={copy.team.empty} />
      </section>
    </>
  );
}
