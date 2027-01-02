import { describe, it, expect, vi, afterEach } from "vitest";
import { log } from "@/lib/utils/logger";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("log", () => {
  // Regression: everything went through console.log in production, which the
  // build strips, so server errors never appeared.
  it.each(["info", "warn", "error"] as const)(
    "%s writes to the matching console method in production",
    (level) => {
      vi.stubEnv("NODE_ENV", "production");
      const spy = vi.spyOn(console, level).mockImplementation(() => {});

      log[level]("something happened");

      expect(spy).toHaveBeenCalledWith("something happened");
    },
  );

  it("passes the error and the context on", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const error = new Error("boom");

    log.error("failed", error, { matchId: 1 });

    expect(spy).toHaveBeenCalledWith("failed", error, { matchId: 1 });
  });

  it("keeps debug quiet outside development", () => {
    vi.stubEnv("NODE_ENV", "production");
    const spy = vi.spyOn(console, "debug").mockImplementation(() => {});

    log.debug("detail");

    expect(spy).not.toHaveBeenCalled();
  });
});
