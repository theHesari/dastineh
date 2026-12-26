"use client";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { Toaster } from "@/components/Toaster/Toaster";
import { copy } from "@/copy";
import { useConfirmStore } from "./confirm";
import { useToastStore } from "./toast";

// Rendered once in Providers: the toast region and the confirm dialog.
export function FeedbackHost() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);
  const request = useConfirmStore((s) => s.request);
  const answer = useConfirmStore((s) => s.answer);
  return (
    <>
      <Toaster toasts={toasts} onDismiss={dismiss} closeLabel={copy.common.feedback.close} />
      {request && (
        <ConfirmDialog
          title={request.title}
          body={request.body}
          confirmLabel={request.confirm}
          cancelLabel={copy.common.feedback.cancel}
          onAnswer={answer}
        />
      )}
    </>
  );
}
