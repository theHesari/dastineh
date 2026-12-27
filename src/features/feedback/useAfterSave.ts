"use client";
import { useEffect, useRef } from "react";

// Runs `then` once for each new saved action state. Two traps it avoids (F-12.R23, 2026-12-28):
// - Navigating from inside the action: the action's own response (a render of the current page) lands after the
//   push and takes the browser back to the form.
// - A plain effect on `state.saved`: with cacheComponents a page kept for back/forward re-runs its effects when shown
//   again, which sent «ویرایش معرفی» straight back to «حساب من». The ref survives that, so each state runs once.
export function useAfterSave<S extends object>(state: S, saved: (s: S) => boolean, then: (s: S) => void) {
  const done = useRef<S | null>(null);
  useEffect(() => {
    if (!saved(state) || done.current === state) return;
    done.current = state;
    then(state);
  });
}
