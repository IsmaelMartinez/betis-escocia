import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    environmentOptions: {
      url: "http://localhost/",
    },
    // Unit and integration tests only; Playwright runs e2e/.
    include: [
      "tests/unit/**/*.test.{ts,tsx}",
      "tests/integration/**/*.test.{ts,tsx}",
      "tests/helpers/**/*.test.{ts,tsx}",
    ],
    setupFiles: ["tests/setup.ts"],
    // Coverage configuration
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      // Every source file counts, including ones no test imports.
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      exclude: ["**/*.d.ts"],
      // Set a little under what the suite reaches today (about 86% lines,
      // 79% branches), so a real drop fails the run. Raise them as coverage
      // grows; do not lower them to get a change through.
      thresholds: {
        lines: 80,
        statements: 80,
        functions: 80,
        branches: 75,
      },
    },
    // Test execution settings
    testTimeout: 10000, // 10 seconds timeout for tests
    hookTimeout: 10000, // 10 seconds timeout for hooks
    reporters: [["default", { summary: false }]],
  },
});
