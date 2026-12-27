// Shared look of dialogs, alert dialogs and sheets (matches components/ConfirmDialog): a square paper panel with the
// overlay shadow over a 32% ink veil; title in the text voice (lead 600 — a dialog is not a section), body in stone.
// Motion: a short fade only (Brand §9: nothing bounces or zooms); off under reduced motion.
export const veil =
  "fixed inset-0 z-50 bg-ink/32 duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0";
export const panel = "z-50 bg-paper text-ink shadow-overlay outline-none rounded-none";
export const centered =
  "fixed top-1/2 left-1/2 grid w-[min(calc(100%-32px),420px)] -translate-x-1/2 -translate-y-1/2 gap-2 p-8 text-start " +
  "duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0";
export const titleText = "font-sans text-lead font-semibold text-ink";
export const descriptionText = "text-body text-stone whitespace-pre-line";
export const actionsRow = "mt-6 flex flex-wrap items-center justify-start gap-4";
export const headerStack = "flex flex-col gap-2 text-start";
