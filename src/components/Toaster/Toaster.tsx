import { Icon } from "../Icon/Icon";
import styles from "./Toaster.module.css";

type Props = { toasts: { id: number; text: string }[]; onDismiss: (id: number) => void; closeLabel: string };

// Bottom-centre stack of short messages; the region stays mounted so screen readers hear each one.
export function Toaster({ toasts, onDismiss, closeLabel }: Props) {
  return (
    <div role="status" aria-live="polite" className={styles.region}>
      {toasts.map((t) => (
        <div key={t.id} className={styles.toast}>
          <Icon name="check" size={20} />
          <span>{t.text}</span>
          <button type="button" className={styles.close} aria-label={closeLabel} onClick={() => onDismiss(t.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
