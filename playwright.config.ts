import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  globalSetup: "./e2e/global-setup.ts",
  workers: 1,
  use: { baseURL: "http://localhost:3100" },
  webServer: { command: "npm run build && npx next start -p 3100",
    env: { REMEMBER_PATH: "on", DATABASE_URL: process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test" }, url: "http://localhost:3100", reuseExistingServer: false, timeout: 240_000 },
});
