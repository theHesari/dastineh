import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export type Tone = "warn" | "ok" | "off" | "seal";

// Status pills on ui/badge: the tone carries the state, the words say it. Admin is ink only (kit «مدیریت»), so the
// "seal" tone (featured, verified, team) is an ink outline, not the buyer accent.
const tones: Record<Tone, string> = {
  warn: "bg-warning-bg text-warning",
  ok: "bg-success-bg text-success",
  off: "bg-sand text-stone",
  seal: "bg-paper text-ink shadow-[inset_0_0_0_1px_var(--color-dust)]",
};

export function Pill({ tone, children }: { tone?: Tone; children: ReactNode }) {
  return <Badge data-tone={tone} className={`[&>svg]:size-3.5 ${tone ? tones[tone] : ""}`}>{children}</Badge>;
}
