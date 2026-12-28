import { test, expect } from "./fixtures";

test.describe("Site Navigation", () => {
  test("should navigate through the four sections", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator("header").getByText("No busques más que no hay"),
    ).toBeVisible();

    const nav = page.getByRole("navigation", { name: "Principal" });
    for (const [name, path, heading] of [
      ["Partidos", "/partidos", "Partidos"],
      ["Clasificación", "/clasificacion", "Clasificación"],
      ["La Peña", "/la-pena", "La Peña"],
      ["Historia", "/historia", "Historia"],
    ]) {
      await nav.getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**${path}`);
      await expect(
        page.getByRole("heading", { name: heading, level: 1 }),
      ).toBeVisible();
      await expect(
        nav.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    }
  });

  test("should have working logo link to home", async ({ page }) => {
    // Start from a different page
    await page.goto("/la-pena");

    // Click on logo to go home - wait for navigation to complete
    await page.locator('header a[href="/"]').click();
    await expect(page).toHaveURL("/");
  });

  test("should have responsive navigation menu", async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    // The language toggle is there without opening the menu.
    await expect(page.getByRole("link", { name: "English" })).toBeVisible();

    const mobileMenuButton = page.getByRole("button", { name: /menú/i });
    await expect(mobileMenuButton).toBeVisible();
    await mobileMenuButton.click();

    const menu = page.locator("#mobile-nav");
    for (const name of ["Partidos", "Clasificación", "La Peña", "Historia"]) {
      await expect(menu.getByRole("link", { name, exact: true })).toBeVisible();
    }
  });

  test("should handle 404 pages gracefully", async ({
    page,
    expectErrorFrom,
  }) => {
    // The browser logs the 404 itself as a console error.
    expectErrorFrom("/non-existent-page");
    const response = await page.goto("/non-existent-page");
    expect(response?.status()).toBe(404);

    // Should show 404 page
    await expect(page.getByText(/404/i)).toBeVisible();
    await expect(page.getByText(/página no encontrada/i)).toBeVisible();

    // Should have link back to home
    await expect(
      page.getByRole("link", { name: /volver al inicio/i }),
    ).toBeVisible();
  });

  test("should have accessible navigation", async ({ page }) => {
    await page.goto("/");

    // Navigation should have proper ARIA labels
    const nav = page.getByRole("navigation", { name: "Principal" });
    await expect(nav).toBeVisible();

    // Links should be keyboard accessible - focus through navigation
    // Keep pressing Tab until we find a focused link in the navigation
    let attempts = 0;
    let focused = false;
    const maxAttempts = 10;

    while (attempts < maxAttempts && !focused) {
      await page.keyboard.press("Tab");
      attempts++;

      // Check if any navigation link is focused
      const navLinks = nav.getByRole("link");
      const count = await navLinks.count();

      for (let i = 0; i < count; i++) {
        const link = navLinks.nth(i);
        try {
          await expect(link).toBeFocused({ timeout: 100 });
          focused = true;
          break;
        } catch {
          // Continue to next link
        }
      }
    }

    expect(focused).toBe(true);
  });

  test("should preserve navigation state during navigation", async ({
    page,
  }) => {
    await page.goto("/");

    // Navigation should remain visible and functional on all pages
    const navigationLinks = [
      "/partidos",
      "/clasificacion",
      "/la-pena",
      "/historia",
      "/visita",
    ];

    for (const link of navigationLinks) {
      await page.goto(link);

      // Navigation should still be present and functional
      const nav = page.getByRole("navigation", { name: "Principal" });
      await expect(nav).toBeVisible();
      await expect(nav.getByRole("link").first()).toBeVisible();
    }
  });

  test("should handle external links correctly", async ({ page }) => {
    await page.goto("/");

    // Find external links (social media, external resources)
    const externalLinks = page.locator('a[target="_blank"]');

    if ((await externalLinks.count()) > 0) {
      const firstExternalLink = externalLinks.first();

      // External links should have proper attributes
      await expect(firstExternalLink).toHaveAttribute("target", "_blank");
      await expect(firstExternalLink).toHaveAttribute(
        "rel",
        /noopener|noreferrer/,
      );
    }
  });

  test("should maintain scroll position appropriately", async ({ page }) => {
    await page.goto("/");

    // Scroll down on the page
    await page.evaluate(() => window.scrollTo(0, 500));

    // Navigate to another page
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: "La Peña" })
      .click();
    await page.waitForLoadState("networkidle");

    // Should start at top of new page
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBe(0);
  });

  test("English readers stay in English on every section", async ({ page }) => {
    await page.goto("/en");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [name, path] of [
      ["Matches", "/en/matches"],
      ["Table", "/en/table"],
      ["The Club", "/en/club"],
      ["History", "/en/history"],
    ]) {
      await nav.getByRole("link", { name, exact: true }).click();
      await page.waitForURL(`**${path}`);
      await expect(
        page.getByRole("heading", { name, level: 1, exact: true }),
      ).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    }
  });

  test("the language switch keeps you on the same page", async ({ page }) => {
    await page.goto("/historia");
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: "English" })
      .click();
    await page.waitForURL("**/en/history");
    await expect(
      page.getByRole("heading", { name: "The club opens" }),
    ).toBeVisible();
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Español" })
      .click();
    await page.waitForURL(/\/historia$/);
    await expect(
      page.getByRole("heading", { name: "Se inaugura la peña" }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("unknown English addresses get an English 404", async ({
    page,
    expectErrorFrom,
  }) => {
    expectErrorFrom("/en/nope");
    const response = await page.goto("/en/nope");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("Page not found")).toBeVisible();
  });

  test("should offer the English page", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: "English" })
      .click();
    await page.waitForURL("**/en");
    await expect(
      page.getByRole("heading", { name: "Real Betis in Scotland", level: 1 }),
    ).toBeVisible();
  });
});
