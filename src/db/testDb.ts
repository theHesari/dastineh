import postgres from "postgres";

// Test-only connection; the schema is reset and seeded once by vitest.globalSetup.ts.
export const testDb = () => postgres(process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test", { onnotice: () => {} });
