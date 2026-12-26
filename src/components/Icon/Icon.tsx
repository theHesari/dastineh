import { paths, type IconName } from "./paths";

export type { IconName };

// Any stored icon name: known names pass, anything else falls back to the photo placeholder.
export const toIconName = (n?: string | null): IconName => (n && n in paths ? (n as IconName) : "image");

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
