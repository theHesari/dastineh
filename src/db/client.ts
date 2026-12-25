import "server-only";
import postgres from "postgres";

// One pool per server process (TECHNICAL-SPEC §7).
export const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost/dastineh", { onnotice: () => {} });
