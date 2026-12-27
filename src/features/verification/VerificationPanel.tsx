import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { Verification } from "@/api/verification";
import { askForVerification } from "./actions";
import styles from "./VerificationPanel.module.css";

const icons = { requested: "image", reviewing: "search", approved: "check", declined: "error" } as const;
const tones = { requested: "neutral", reviewing: "neutral", approved: "ok", declined: "err" } as const;

// F-13.R4, R9: exactly one status as a status pill, with an icon and words (never color alone).
// Content only: the dashboard puts it in a margin Section titled «دست‌ساز تأییدشده».
export function VerificationPanel({ verification }: { verification: Verification | null }) {
  const v = copy.verification;
  const canAsk = !verification || verification.status === "declined";
  return (
    <div className={styles.panel}>
      {verification ? (
        <div className={styles.state}>
          <p className={styles.status} data-tone={tones[verification.status]} role="status">
            <Icon name={icons[verification.status]} size={16} />
            <span>{v.status[verification.status]}</span>
          </p>
          {verification.reason && <p className={styles.reason}>{v.reasonBy(verification.reason)}</p>}
        </div>
      ) : (
        <p className={styles.intro}>{v.intro}</p>
      )}
      {canAsk && (
        <form action={askForVerification}>
          <Button type="submit" variant="secondary">{verification ? v.again : v.request}</Button>
        </form>
      )}
    </div>
  );
}
