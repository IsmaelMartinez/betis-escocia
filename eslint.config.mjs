import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// The Next.js configs bring their own plugins (Next, React, React Hooks,
// jsx-a11y, import, typescript-eslint) and match JS and TS files.
export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // Next's TypeScript preset lowers these to warnings, and CI runs
    // `eslint .` with no warning limit, so keep them as errors. The test
    // overrides below still switch no-unused-vars off for tests.
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-unused-expressions": "error",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    ".vitest/**",
  ]),
  {
    files: [
      "tests/**/*",
      "**/*.test.ts",
      "**/*.test.tsx",
      "**/*.spec.ts",
      "**/*.spec.tsx",
    ],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@next/next/no-assign-module-variable": "off",
      "@next/next/no-img-element": "off",
      "react-hooks/refs": "off",
    },
  },
  {
    files: ["*.config.js", "*.config.ts", "*.config.mjs"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);
