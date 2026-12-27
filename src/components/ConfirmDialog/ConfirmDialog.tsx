"use client";
import { AlertDialog as Primitive } from "radix-ui";
import { useRef, useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogDescription, AlertDialogFooter, AlertDialogOverlay,
  AlertDialogPortal, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { centered, panel } from "@/components/ui/overlay-styles";
import { cn } from "@/lib/utils";

type Props = { title: string; body?: string; confirmLabel: string; cancelLabel: string; onAnswer: (ok: boolean) => void };

// ui/alert-dialog: focus is trapped, Escape and a click on the veil cancel, focus goes back to whatever opened it.
// The answer button takes the focus first (the question was asked because the person meant to act).
export function ConfirmDialog({ title, body, confirmLabel, cancelLabel, onAnswer }: Props) {
  const confirm = useRef<HTMLButtonElement>(null);
  // Whatever asked the question (no Radix trigger here): focus goes back to it when the dialog leaves.
  const [opener] = useState(() => (typeof document === "undefined" ? null : (document.activeElement as HTMLElement | null)));
  return (
    <AlertDialog open onOpenChange={(open) => !open && onAnswer(false)}>
      <AlertDialogPortal>
        <AlertDialogOverlay onClick={() => onAnswer(false)} />
        <Primitive.Content
          data-slot="alert-dialog-content"
          className={cn(panel, centered)}
          {...(body ? {} : { "aria-describedby": undefined })} // no description: say so, rather than point at none
          onOpenAutoFocus={(e) => { e.preventDefault(); confirm.current?.focus(); }}
          onCloseAutoFocus={(e) => { e.preventDefault(); opener?.focus(); }}
        >
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {body ? <AlertDialogDescription>{body}</AlertDialogDescription> : null}
          <AlertDialogFooter>
            <AlertDialogAction ref={confirm} onClick={() => onAnswer(true)}>{confirmLabel}</AlertDialogAction>
            <AlertDialogCancel onClick={() => onAnswer(false)}>{cancelLabel}</AlertDialogCancel>
          </AlertDialogFooter>
        </Primitive.Content>
      </AlertDialogPortal>
    </AlertDialog>
  );
}
