import { showToast, TOAST_MS } from "@/components/Toaster/Toaster";

// Short confirmations after an action (owner, 2026-12-26). Never the only place an error is shown.
// Shown by sonner (components/Toaster, mounted once in FeedbackHost).
export { TOAST_MS };
export const toast = (text: string) => void showToast(text);
