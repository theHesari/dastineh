"use client";
import { useEffect, useRef } from "react";
import { Button } from "../Button/Button";
import styles from "./ConfirmDialog.module.css";

type Props = { title: string; body?: string; confirmLabel: string; cancelLabel: string; onAnswer: (ok: boolean) => void };

// Native modal <dialog>: focus is trapped and Escape cancels; focus goes back to whatever opened it.
export function ConfirmDialog({ title, body, confirmLabel, cancelLabel, onAnswer }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) dialog.showModal?.();
    return () => { dialog?.close?.(); opener?.focus?.(); };
  }, []);
  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="confirm-title" aria-describedby={body ? "confirm-body" : undefined}
      open={typeof HTMLDialogElement !== "undefined" && !HTMLDialogElement.prototype.showModal ? true : undefined}
      onCancel={(e) => { e.preventDefault(); onAnswer(false); }}
      onClick={(e) => e.target === e.currentTarget && onAnswer(false)}>
      <div className={styles.inner}>
        <h2 id="confirm-title">{title}</h2>
        {body && <p id="confirm-body">{body}</p>}
        <div className={styles.actions}>
          <Button onClick={() => onAnswer(true)} autoFocus>{confirmLabel}</Button>
          <Button variant="text" onClick={() => onAnswer(false)}>{cancelLabel}</Button>
        </div>
      </div>
    </dialog>
  );
}
