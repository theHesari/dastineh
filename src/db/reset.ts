import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { Sql } from "postgres";
import { seed } from "./seed";

const dir = join(process.cwd(), "db/migrations");

export const migrate = async (sql: Sql) => {
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    await sql.unsafe(readFileSync(join(dir, file), "utf8"));
  }
};

// Drops everything and rebuilds: dev and test databases only.
export const reset = async (sql: Sql) => {
  await sql.unsafe("drop schema public cascade; create schema public;");
  await migrate(sql);
  await seed(sql);
};
