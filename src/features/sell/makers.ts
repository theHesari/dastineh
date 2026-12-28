import "server-only";
import { listMakers } from "@/api/showcase";

// /sell shows a different maker than /shop: the hero's hands and the artist line are picked by index (F-03).
export async function sellMaker(index: number) {
  const makers = await listMakers(4);
  return makers[index % Math.max(1, makers.length)] ?? null;
}
