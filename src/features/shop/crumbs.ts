import type { Crumb } from "@/components/Breadcrumb/Breadcrumb";
import { copy } from "@/copy";

// Every buyer breadcrumb starts at the shop's front page (DESIGN-SYSTEM §6).
export const homeCrumb: Crumb = { label: copy.common.home, href: "/shop" };
export const occasionsCrumb: Crumb = { label: copy.common.sections.occasions, href: "/shop#occasions" };
