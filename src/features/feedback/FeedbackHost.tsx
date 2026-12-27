"use client";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { Toaster } from "@/components/Toaster/Toaster";
import { copy } from "@/copy";
import { useConfirmStore } from "./confirm";

// Rendered once in Providers: the toast region (sonner) and the confirm dialog.
export function FeedbackHost() {
  const request = useConfirmStore((s) => s.request);
  const answer = useConfirmStore((s) => s.answer);
  return (
    <>
      <Toaster />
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
