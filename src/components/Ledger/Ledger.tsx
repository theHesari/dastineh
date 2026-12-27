type Figure = { label: string; value: string; note?: string };

// F-21.R3: the business at a glance as one ruled row of figures — no cards (kit «مدیریت»). Two per row, then one column
// per figure from 1100px, each divided from the next by a sand hairline.
export function Ledger({ figures }: { figures: Figure[] }) {
  return (
    <dl
      className="m-0 grid grid-cols-2 border-y border-dust min-[1100px]:grid-cols-[repeat(var(--n,6),minmax(0,1fr))]"
      style={{ "--n": figures.length } as React.CSSProperties}
    >
      {figures.map((f) => (
        <div key={f.label} className="grid content-start gap-1 border-b border-sand px-4 py-6 min-[1100px]:border-b-0 min-[1100px]:not-first:border-s">
          <dt className="text-(length:--text-small) text-stone">{f.label}</dt>
          <dd className="m-0 text-(length:--text-title) font-semibold whitespace-nowrap tabular-nums"><bdi>{f.value}</bdi></dd>
          {f.note && <dd className="m-0 text-(length:--text-caption) text-stone">{f.note}</dd>}
        </div>
      ))}
    </dl>
  );
}
