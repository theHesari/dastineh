"use client";
import { useEffect } from "react";

// F-12.R15: the «کارتان منتشر شد» note shows once; the address loses ?published so reload or Back doesn't show it again.
export function ForgetPublished() {
  useEffect(() => window.history.replaceState(window.history.state, "", "/dashboard"), []);
  return null;
}
