/* eslint-disable react-hooks/rules-of-hooks */
import { test as base, expect } from "@playwright/test";

/**
 * Every test fails if the page logs a console error, throws an uncaught
 * error, or has a request fail while it runs. The listeners are attached
 * before the test navigates, so problems during the first load count too.
 *
 * Requests aborted by navigation (net::ERR_ABORTED) are not failures.
 * Without FOOTBALL_DATA_API_KEY (as in CI) the football-data routes answer
 * with an error on purpose and the pages show their fallback, so the
 * browser's "Failed to load resource" for those routes is expected then.
 * A test that requests a failing path on purpose (a 404, say) lists it with
 * `expectErrorFrom("/that-path")`.
 */
const FOOTBALL_DATA_ROUTES = ["/api/standings", "/api/matches"];

function isExpectedWithoutApiKey(url: string): boolean {
  if (process.env.FOOTBALL_DATA_API_KEY) return false;
  return FOOTBALL_DATA_ROUTES.includes(pathOf(url));
}

type Fixtures = {
  expectedErrorPaths: Set<string>;
  expectErrorFrom: (path: string) => void;
};

function pathOf(url: string): string {
  return new URL(url, "http://localhost").pathname;
}

export const test = base.extend<Fixtures>({
  expectedErrorPaths: async ({}, use) => {
    await use(new Set());
  },
  expectErrorFrom: async ({ expectedErrorPaths }, use) => {
    await use((path) => expectedErrorPaths.add(path));
  },
  page: async ({ page, expectedErrorPaths }, use) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => {
      problems.push(`Uncaught error: ${error.message}`);
    });
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const source = msg.location().url;
      // Only the browser's own report of an expected failing response is
      // exempt; anything else logged from those URLs still fails the test.
      const isResourceError = msg.text().startsWith("Failed to load resource");
      if (isResourceError && source) {
        if (isExpectedWithoutApiKey(source)) return;
        if (expectedErrorPaths.has(pathOf(source))) return;
      }
      problems.push(
        `Console error: ${msg.text()}${source ? ` (${source})` : ""}`,
      );
    });
    page.on("requestfailed", (request) => {
      const reason = request.failure()?.errorText ?? "unknown";
      if (reason.includes("ERR_ABORTED")) return;
      problems.push(`Request failed: ${request.url()} (${reason})`);
    });

    await use(page);

    expect(problems, "console errors, page errors or failed requests").toEqual(
      [],
    );
  },
});

export { expect };
