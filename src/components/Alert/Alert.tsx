import { Icon } from "../Icon/Icon";

type Props = { tone: "success" | "warning" | "error"; title: string; body?: string };
const icons = { success: "check", warning: "warn", error: "error" } as const;
// States keep their own colour pairs and appear only in messages (DESIGN-SYSTEM §1); square like every panel.
const tones = { success: "bg-success-bg text-success", warning: "bg-warning-bg text-warning", error: "bg-error-bg text-error" };

// Never color alone: icon + message (BRAND-SPEC §5 rule 7).
export function Alert({ tone, title, body }: Props) {
  return (
    <div className={`flex items-start gap-2 rounded-none p-4 text-small leading-[1.7] [&_svg]:mt-[3px] ${tones[tone]}`} role={tone === "error" ? "alert" : "status"}>
      <Icon name={icons[tone]} />
      <div>
        <strong className="block">{title}</strong>
        {body && <p>{body}</p>}
      </div>
    </div>
  );
}
