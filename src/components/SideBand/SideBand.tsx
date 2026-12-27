import { Button } from "../Button/Button";

type Props = { side: "artist" | "buyer"; title: string; body: string; action: string };

// F-02.R14 / F-03 (owner's pick): each landing ends with one cream band inviting the other side — the «هنرمند هستید؟»
// band and its sell-side twin — with a secondary button (one primary per page). Links to /go/* are never prefetched.
// DESIGN-SYSTEM §6 band: full-width cream, 64px padding, title + one line + the button; on wide screens half the width.
export function SideBand({ side, title, body, action }: Props) {
  const artist = side === "artist";
  return (
    <section className="mt-(--section) bg-cream py-16" aria-labelledby={`band-${side}`}>
      <div className="container grid justify-items-start gap-2 text-start md:*:max-w-[calc(50%-var(--gutter)/2)] [&_p]:max-w-[48ch]">
        <h2 id={`band-${side}`}>{title}</h2>
        <p>{body}</p>
        <Button variant="secondary" icon="arrow" href={artist ? "/go/sell" : "/go/shop"} prefetch={false} className="mt-4">{action}</Button>
      </div>
    </section>
  );
}
