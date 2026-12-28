"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

// Toasts match components/Toaster: an ink strip with paper text in small, square, the overlay shadow, bottom centre.
// (The old Toaster moves under the header on phones; sonner has one position — pass position="top-center" there
// if a page needs it.) Light only, so no theme hook; no status icons, the words carry the message.
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      dir="rtl"
      position="bottom-center"
      className="toaster"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-[min(100%,420px)] items-center gap-2 bg-ink py-2 ps-4 pe-2 font-sans text-small text-paper shadow-overlay rounded-none",
          title: "font-semibold",
          description: "text-paper",
          actionButton: "ms-auto min-h-12 cursor-pointer px-4 font-semibold text-paper underline-offset-[6px] hover:underline",
          cancelButton: "min-h-12 cursor-pointer px-4 text-paper",
          closeButton: "text-paper",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
