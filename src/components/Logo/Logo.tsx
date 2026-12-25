import { copy } from "@/copy";
import { Seal } from "../Seal/Seal";
import styles from "./Logo.module.css";

type Props = { tone?: "ink" | "paper"; size?: "md" | "lg" };

// Seal sits after the wordmark in RTL order, i.e. to its visual left (BRAND-SPEC §6).
export function Logo({ tone = "ink", size = "md" }: Props) {
  return (
    <span className={`${styles.lockup} ${styles[tone]} ${styles[size]}`}>
      <span className={styles.wordmark}>{copy.common.name}</span>
      <Seal tone={tone === "paper" ? "paper" : "seal"} size={size === "lg" ? 40 : 32} />
    </span>
  );
}
