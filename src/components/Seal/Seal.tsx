import styles from "./Seal.module.css";

type Props = { label?: string; tone?: "seal" | "ink" | "paper"; size?: number };

// Square-kufic «د» on a 6-unit grid (BRAND-SPEC §6). Concept geometry from the UI kit.
export function Seal({ label, tone = "seal", size = 24 }: Props) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg className={styles[tone]} width={size} height={size} viewBox="0 0 48 48" {...a11y}>
      <rect x="3" y="3" width="42" height="42" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="28" y="12" width="7" height="24" fill="currentColor" />
      <rect x="22" y="12" width="13" height="6" fill="currentColor" />
      <rect x="13" y="30" width="22" height="6" fill="currentColor" />
    </svg>
  );
}
