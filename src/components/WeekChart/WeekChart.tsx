import { toPersianDigits } from "@/lib/digits";
import styles from "./WeekChart.module.css";

type Props = { label: string; series: { name: string; values: number[] }[]; weeks: string[] };

// F-21.R5: weekly bars, one group per week (RTL: oldest at the start side, time runs toward the end), with a legend and a table for screen readers.
export function WeekChart({ label, series, weeks }: Props) {
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const groupW = 560 / weeks.length, barW = Math.min(18, (groupW - 12) / series.length);
  return (
    <figure className={styles.chart}>
      <svg viewBox="0 0 560 170" role="img" aria-label={label}>
        {weeks.map((w, i) => {
          const x0 = 560 - (i + 1) * groupW + 6;
          return (
            <g key={w}>
              {series.map((s, k) => {
                const h = Math.round((s.values[i] / max) * 130);
                return <rect key={s.name} className={styles[`s${k}`]} x={x0 + k * barW} y={140 - h} width={barW - 2} height={h} rx="2" />;
              })}
              <text x={x0 + (series.length * barW) / 2} y="162" textAnchor="middle" className={styles.tick}>{w}</text>
            </g>
          );
        })}
        <line x1="0" y1="140.5" x2="560" y2="140.5" className={styles.axis} />
      </svg>
      <figcaption className={styles.legend}>{series.map((s, k) => <span key={s.name}><i className={styles[`s${k}`]} />{s.name}</span>)}</figcaption>
      <table className="visually-hidden">
        <thead><tr><th>{label}</th>{series.map((s) => <th key={s.name}>{s.name}</th>)}</tr></thead>
        <tbody>{weeks.map((w, i) => <tr key={w}><th>{w}</th>{series.map((s) => <td key={s.name}>{toPersianDigits(s.values[i])}</td>)}</tr>)}</tbody>
      </table>
    </figure>
  );
}
