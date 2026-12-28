import "server-only";
import { listCategories } from "@/api/taxonomy";
import type { SectionLink } from "@/components/SiteHeader/SectionLinks";
import { copy } from "@/copy";
import { searchHref } from "@/lib/searchHref";

const s = copy.common.sections;

// Buyer sections: each type of work (filtered results) and the occasions on /shop; an occasion page or an occasion
// filter counts as «مناسبت‌ها».
export async function buyerSections(): Promise<SectionLink[]> {
  const categories = await listCategories();
  return [
    ...categories.map((c) => ({ href: searchHref({}, { category: c.slug }), label: c.name })),
    { href: "/shop#occasions", label: s.occasions, also: ["/occasions/", "/search?occasion"] },
  ];
}

// Artist sections: the parts of /sell (anchors on its margin sections).
export const artistSections: SectionLink[] = [
  { href: "/sell#sell-process", label: s.process },
  { href: "/sell#sell-terms", label: s.plans },
  { href: "/sell#ask", label: s.questions },
];
