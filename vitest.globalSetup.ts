import postgres from "postgres";
import { reset } from "./src/db/reset";

// Fresh, seeded test database once per run; tests only read (or clean up their own rows).
export default async function setup() {
  const sql = postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test", { onnotice: () => {} });
  await reset(sql);
  await sql.end();
}
