// npm run db:reset — rebuild and seed the dev database (DATABASE_URL).
import postgres from "postgres";
import { reset } from "../src/db/reset";

const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost/dastineh", { onnotice: () => {} });
await reset(sql);
await sql.end();
console.log("database reset and seeded");
