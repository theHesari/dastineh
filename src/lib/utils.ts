import { createCn } from "cn/config";

// Class joining + Tailwind conflict resolution (shadcn's `cn`), taught our theme names: without this,
// cn("text-body text-ink", "text-small") would drop text-ink, because "body"/"small" look like colours to it.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "title", "lead", "body", "small", "caption"] }],
      rounded: [{ rounded: ["none", "button", "control", "full"] }],
      shadow: [{ shadow: ["overlay"] }],
    },
  },
});
