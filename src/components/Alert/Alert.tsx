import { Icon } from "../Icon/Icon";
import styles from "./Alert.module.css";

type Props = { tone: "success" | "warning" | "error"; title: string; body?: string };
const icons = { success: "check", warning: "warn", error: "error" } as const;

// Never color alone: icon + message (BRAND-SPEC §5 rule 7).
export function Alert({ tone, title, body }: Props) {
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === "error" ? "alert" : "status"}>
      <Icon name={icons[tone]} />
      <div>
        <strong>{title}</strong>
        {body && <p>{body}</p>}
      </div>
    </div>
  );
}
