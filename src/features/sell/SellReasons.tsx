import { copy } from "@/copy";
import { cols } from "./SellProcess";

// Why sell on Dastineh (DESIGN-SYSTEM §10, owner's pick «الف»): three large figures under a hairline — the figure at
// display size in the text voice, its unit, one line.
export function SellReasons() {
  return (
    <div className={cols}>
      {copy.sell.figures.map((f) => (
        <div key={f.unit} className="grid content-start gap-1 border-t border-sand pt-4">
          <p className="mb-2 text-display leading-[1.25] font-semibold tabular-nums">{f.n}</p>
          <p className="font-semibold">{f.unit}</p>
          <p className="text-small text-stone">{f.body}</p>
        </div>
      ))}
    </div>
  );
}
