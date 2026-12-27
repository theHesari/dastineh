import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // TECHNICAL-SPEC §8.2: no file over 150 lines of code.
    files: ["src/**", "tests/**", "e2e/**"],
    rules: { "max-lines": ["error", { max: 150, skipBlankLines: true, skipComments: true }] },
  },
  globalIgnores([".next/**", ".next-admin/**", "out/**", "build/**", "next-env.d.ts", "ui-kit/**", "tests/guardrails/fixtures/**", "playwright-report/**", "test-results/**"]),
]);

export default eslintConfig;
