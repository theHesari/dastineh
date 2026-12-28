import type { ReactNode } from "react";

// Empty states are one of the few centred things (DESIGN-SYSTEM §3); no box, a hairline above and below.
export function EmptyState({ text, actions, illustration }: { text: string; actions?: ReactNode; illustration?: "unboxing" }) {
  return (
    <div className="grid justify-items-center gap-4 border-y border-sand px-4 py-16 text-center text-ink">
      {/* eslint-disable-next-line @next/next/no-img-element -- static decorative SVG */}
      {illustration && <img className="h-auto w-[min(100%,240px)]" src={`/illustrations/${illustration}.svg`} alt="" width={1024} height={768} />}
      <p>{text}</p>
      {actions}
    </div>
  );
}
