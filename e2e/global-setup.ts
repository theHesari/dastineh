import postgres from "postgres";
import { reset } from "../src/db/reset";

// e2e reads the seeded test database (same seed as unit tests).
export default async function globalSetup() {
  const sql = postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test", { onnotice: () => {} });
  await reset(sql);
  await sql.end();
}
