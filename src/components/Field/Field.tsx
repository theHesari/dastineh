import { cloneElement, type ReactElement } from "react";
import { Icon } from "../Icon/Icon";
import styles from "./Field.module.css";

type Props = { id: string; label: string; hint?: string; error?: string | null; optional?: string; children: ReactElement };

// Wraps one control: label, hint and error, with the aria wiring injected into the control.
export function Field({ id, label, hint, error, optional, children }: Props) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`${styles.field} ${error ? styles.hasError : ""}`}>
      <label htmlFor={id}>
        {label} {optional && <span className={styles.optional}>{optional}</span>}
      </label>
      {cloneElement(children as ReactElement<Record<string, unknown>>, { "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && <span id={`${id}-hint`} className={styles.hint}>{hint}</span>}
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          <Icon name="error" size={16} />
          {error}
        </span>
      )}
    </div>
  );
}
