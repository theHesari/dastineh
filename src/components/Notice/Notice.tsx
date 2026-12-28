import type { ReactNode } from "react";

type Props = { title: string; body: string; actions: ReactNode; illustration: "lost" | "spill" | "waiting" };

// Calm full-page message for 404, errors and payment-unavailable: an Open Doodles drawing (CC0, self-hosted),
// then title, text and actions kept close together and centred (F-20).
export function Notice({ title, body, actions, illustration }: Props) {
  return (
    <main className="container grid content-start justify-items-center gap-6 pt-(--page-top) pb-(--section) text-center">
      {/* eslint-disable-next-line @next/next/no-img-element -- static decorative SVG */}
      <img className="h-auto w-[min(100%,360px)]" src={`/illustrations/${illustration}.svg`} alt="" width={1024} height={768} />
      <div className="grid justify-items-center gap-2">
        <h1>{title}</h1>
        <p className="max-w-[46ch] text-stone">{body}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">{actions}</div>
    </main>
  );
}
