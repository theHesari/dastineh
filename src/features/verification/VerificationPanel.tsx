import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { copy } from "@/copy";
import type { Verification } from "@/api/verification";
import { askForVerification } from "./actions";
import styles from "./VerificationPanel.module.css";

const icons = { requested: "image", reviewing: "search", approved: "check", declined: "error" } as const;

// F-13.R4, R9: exactly one status, shown with an icon and words (never color alone).
// Content only: the dashboard puts it in a margin Section titled «دست‌ساز تأییدشده».
export function VerificationPanel({ verification }: { verification: Verification | null }) {
  const v = copy.verification;
  const canAsk = !verification || verification.status === "declined";
  return (
    <div className={styles.panel}>
      {verification ? (
        <p className={styles.status} role="status">
          <Icon name={icons[verification.status]} />
          <span>{v.status[verification.status]}</span>
          {verification.reason && <span className={styles.reason}>{v.reasonBy(verification.reason)}</span>}
        </p>
      ) : (
        <p className={styles.intro}>{v.intro}</p>
      )}
      {canAsk && (
        <form action={askForVerification}>
          <Button type="submit" variant="artistOutline">{verification ? v.again : v.request}</Button>
        </form>
      )}
    </div>
  );
}
