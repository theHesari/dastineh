import { toPersianDigits } from "@/lib/digits";

type Props = { label: string; series: { name: string; values: number[] }[]; weeks: string[] };

// Series colours in order: ink, dust, then the buyer accent (the bars and their legend keys).
const bar = ["fill-ink", "fill-dust", "fill-seal"];
const key = ["bg-ink", "bg-dust", "bg-seal"];

// F-21.R5: weekly bars, one group per week (RTL: oldest at the start side, time runs toward the end), with a legend and a table for screen readers.
export function WeekChart({ label, series, weeks }: Props) {
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const groupW = 560 / weeks.length, barW = Math.min(18, (groupW - 12) / series.length);
  return (
    <figure className="m-0 grid gap-4">
      <svg className="h-auto w-full" viewBox="0 0 560 170" role="img" aria-label={label}>
        {weeks.map((w, i) => {
          const x0 = 560 - (i + 1) * groupW + 6;
          return (
            <g key={w}>
              {series.map((s, k) => {
                const h = Math.round((s.values[i] / max) * 130);
                return <rect key={s.name} className={bar[k]} x={x0 + k * barW} y={140 - h} width={barW - 2} height={h} rx="2" />;
              })}
              {/* 11px in the 560-unit drawing: it scales with the chart (DESIGN-SYSTEM §2 sizes are for page text). */}
              <text x={x0 + (series.length * barW) / 2} y="162" textAnchor="middle" className="fill-stone [font:11px_var(--font-ui)]">{w}</text>
            </g>
          );
        })}
        <line x1="0" y1="140.5" x2="560" y2="140.5" className="stroke-sand" />
      </svg>
      <figcaption className="flex flex-wrap gap-4 text-(length:--text-caption) text-stone">
        {series.map((s, k) => <span key={s.name} className="inline-flex items-center gap-2"><i className={`inline-block size-2.5 rounded-[2px] ${key[k]}`} />{s.name}</span>)}
      </figcaption>
      <table className="visually-hidden">
        <thead><tr><th>{label}</th>{series.map((s) => <th key={s.name}>{s.name}</th>)}</tr></thead>
        <tbody>{weeks.map((w, i) => <tr key={w}><th>{w}</th>{series.map((s) => <td key={s.name}>{toPersianDigits(s.values[i])}</td>)}</tr>)}</tbody>
      </table>
    </figure>
  );
}
