// npm run team:add -- 09121234567 — give an existing user the Dastineh team role.
import postgres from "postgres";
import { normalizePhone } from "../src/lib/phone";

const phone = normalizePhone(process.argv[2] ?? "");
if (!phone) throw new Error("Usage: npm run team:add -- <mobile number of a user who has signed in once>");
const sql = postgres(process.env.DATABASE_URL ?? "postgres://localhost/dastineh", { onnotice: () => {} });
const rows = await sql`update users set role = 'team' where phone = ${phone} returning name`;
await sql.end();
console.log(rows.length ? `${rows[0].name} is now on the Dastineh team.` : `No user with ${phone}. Sign in once first.`);
