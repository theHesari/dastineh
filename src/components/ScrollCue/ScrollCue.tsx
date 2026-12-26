"use client";
import { Icon } from "../Icon/Icon";
import styles from "./ScrollCue.module.css";

// A round arrow at the bottom centre of the first screen; it bobs gently and glides to the target section.
export function ScrollCue({ target, label }: { target: string; label: string }) {
  const go = () => {
    const el = document.getElementById(target);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" className={styles.cue} aria-label={label} onClick={go}>
      <Icon name="down" size={24} />
    </button>
  );
}
