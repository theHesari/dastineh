import { axe } from "vitest-axe";

// Returns the ids of axe violations, so tests can assert an empty list.
export const violations = async (el: Element) => (await axe(el)).violations.map((v) => v.id);
