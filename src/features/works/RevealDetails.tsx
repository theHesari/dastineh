"use client";
import { ViewTransition, type ReactNode } from "react";
import { useOpeningWork } from "./opening";

// Directly inside the product page's Suspense boundary (React animates "enter" only on the outermost new element):
// when a card opened this work and the details arrive after the photo, they rise in. A direct visit has no remembered
// card, so nothing moves (Brand §9).
export function RevealDetails({ children }: { children: ReactNode }) {
  const opened = useOpeningWork((s) => s.work !== null);
  // Always the same tree (switching the wrapper on and off would remount the details); only the animation changes.
  return <ViewTransition enter={opened ? "details-in" : "none"} default="none">{children}</ViewTransition>;
}
