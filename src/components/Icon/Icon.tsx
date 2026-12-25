import { paths, type IconName } from "./paths";

export type { IconName };

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none" }}
      // Static, trusted path data from ./paths.
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
