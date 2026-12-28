import Link from "next/link";
import { Icon } from "../Icon/Icon";
import { chipStyles as styles } from "../ChipGroup/chip-styles";

export type LinkChip = { name: string; href: string; current?: boolean };
type Props = { label: string; id: string; chips: LinkChip[]; compact?: boolean; onNavigate?: (href: string) => void };

// A plain click goes to onNavigate when given (results update in place, F-05.R15); modified clicks keep the link.
// Undefined without onNavigate, so server-rendered chips carry no handler.
export const inPlace = (onNavigate?: (href: string) => void) => onNavigate && ((e: React.MouseEvent<HTMLAnchorElement>) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  onNavigate(e.currentTarget.getAttribute("href")!);
});

// Chips that navigate (server-rendered); the selected one carries aria-current and a check icon (never colour alone).
// compact: label read by screen readers only and smaller chips, so several groups share one row.
export function LinkChips({ label, id, chips, compact, onNavigate }: Props) {
  return (
    <div role="group" aria-labelledby={id} className={compact ? "contents" : styles.group}>
      <span id={id} className={compact ? "visually-hidden" : styles.label}>{label}</span>
      <div className={styles.chips}>
        {chips.map((c) => (
          <Link key={c.href + c.name} className={styles.chip} href={c.href} onClick={inPlace(onNavigate)} aria-current={c.current ? "true" : undefined}>{c.current && <Icon name="check" size={16} />}{c.name}</Link>
        ))}
      </div>
    </div>
  );
}
