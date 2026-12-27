import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { Verification } from "@/api/verification";
import { cn } from "@/lib/utils";
import { askForVerification } from "./actions";

const icons = { requested: "image", reviewing: "search", approved: "check", declined: "error" } as const;
const tones = { requested: "neutral", reviewing: "neutral", approved: "ok", declined: "err" } as const;
// DESIGN-SYSTEM §6 status pill: caption, 24px, the state's colour pair (neutral: sand and ink).
const tone = { neutral: "", ok: "bg-success-bg text-success", err: "bg-error-bg text-error" } as const;

// F-13.R4, R9: exactly one status as a status pill, with an icon and words (never color alone).
// Content only: the dashboard puts it in a margin Section titled «دست‌ساز تأییدشده».
export function VerificationPanel({ verification }: { verification: Verification | null }) {
  const v = copy.verification;
  const canAsk = !verification || verification.status === "declined";
  return (
    <div className="grid justify-items-start gap-4">
      {verification ? (
        <div className="grid justify-items-start gap-2">
          <p className={cn("inline-flex h-6 items-center gap-1 rounded-full bg-sand px-2 text-caption leading-none text-ink", tone[tones[verification.status]])} data-tone={tones[verification.status]} role="status">
            <Icon name={icons[verification.status]} size={16} />
            <span>{v.status[verification.status]}</span>
          </p>
          {verification.reason && <p className="text-small">{v.reasonBy(verification.reason)}</p>}
        </div>
      ) : (
        <p className="text-stone">{v.intro}</p>
      )}
      {canAsk && (
        <form action={askForVerification}>
          <Button type="submit" variant="secondary">{verification ? v.again : v.request}</Button>
        </form>
      )}
    </div>
  );
}
