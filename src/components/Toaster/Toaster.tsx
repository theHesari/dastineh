"use client";
import { useSyncExternalStore } from "react";
import { toast as sonner } from "sonner";
import { Toaster as UiToaster } from "@/components/ui/sonner";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";

export const TOAST_MS = 4000;

// Phones: under the header, so a toast never covers the add-to-basket row at the bottom.
const phone = "(max-width: 599px)";
const media = () => (typeof window.matchMedia === "function" ? window.matchMedia(phone) : null);
const subscribe = (on: () => void) => {
  const m = media();
  m?.addEventListener("change", on);
  return () => m?.removeEventListener("change", on);
};
const isPhone = () => media()?.matches ?? false;

// One short message: an ink strip with paper text in small, square, the overlay shadow; a check, the words, a close.
function ToastBody({ id, text }: { id: string | number; text: string }) {
  return (
    <div role="status" className="mx-auto flex w-fit max-w-full items-center gap-2 rounded-none bg-ink ps-4 pe-2 py-2 font-sans text-small text-paper shadow-overlay">
      <Icon name="check" size={20} />
      <span>{text}</span>
      <button
        type="button"
        className="size-12 cursor-pointer border-0 bg-transparent text-[1.25rem] text-inherit focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-paper"
        aria-label={copy.common.feedback.close}
        onClick={() => sonner.dismiss(id)}
      >×</button>
    </div>
  );
}

// Shown for TOAST_MS, at most three at once (sonner's own limit), all of them open (no collapsed stack).
export const showToast = (text: string) => sonner.custom((id) => <ToastBody id={id} text={text} />, { duration: TOAST_MS });

// Mounted once (FeedbackHost): bottom centre on wide screens, under the header on phones.
export function Toaster() {
  const onPhone = useSyncExternalStore(subscribe, isPhone, () => false);
  return (
    <UiToaster
      position={onPhone ? "top-center" : "bottom-center"}
      offset={{ bottom: 24 }}
      mobileOffset={{ top: 72, left: 16, right: 16 }}
      expand
      gap={8}
      visibleToasts={3}
      duration={TOAST_MS}
      customAriaLabel={copy.common.feedback.region}
      style={{ "--width": "420px" } as React.CSSProperties}
    />
  );
}
