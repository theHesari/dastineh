import { defineConfig } from "@playwright/test";

const env = { REMEMBER_PATH: "on", NEXT_PUBLIC_SITE_URL: "http://localhost:3100", DATABASE_URL: process.env.DATABASE_URL_TEST ?? "postgres://localhost/dastineh_test" };

// One build, two servers: the public site on 3100 and the admin app (F-21, ADMIN_SITE=on) on 3101.
export default defineConfig({
  testDir: "e2e",
  globalSetup: "./e2e/global-setup.ts",
  workers: 1,
  use: { baseURL: "http://localhost:3100" },
  webServer: [
    { command: "npm run build && (ADMIN_SITE=on npx next start -p 3101 & npx next start -p 3100)", env, url: "http://localhost:3100", reuseExistingServer: false, timeout: 240_000 },
    // Started by the command above (so it is already up here, hence "reuse"); this entry only waits for the admin port.
    { command: "node -e \"setInterval(() => {}, 1 << 30)\"", url: "http://localhost:3101/sign-in", reuseExistingServer: true, timeout: 240_000 },
  ],
});
