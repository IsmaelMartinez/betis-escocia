import { test, expect } from "./fixtures";

test.describe("Home Page Happy Path", () => {
  test("should load successfully and display key elements", async ({
    page,
  }) => {
    // 2.1.1 Verify page loads successfully (HTTP 200)
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    // 2.1.2 Assert visibility of key elements (e.g., hero section, main headings, navigation bar)
    await expect(
      page.getByRole("heading", { name: "Béticos en Escocia", level: 1 }),
    ).toBeVisible();
    // The next match card is part of the first screen.
    await expect(page.getByText(/^Próximo partido/)).toBeVisible();
    await expect(page.locator("nav")).toBeVisible();
    // Look for the logo/home link instead of "Inicio" text
    await expect(page.locator('header a[href="/"]')).toBeVisible();
  });

  test("should navigate to other unauthenticated pages", async ({ page }) => {
    await page.goto("/");

    // 2.1.3 Verify basic navigation to other unauthenticated pages
    await page
      .getByRole("navigation", { name: "Principal" })
      .getByRole("link", { name: "Partidos", exact: true })
      .click();
    await expect(page).toHaveURL("/partidos");
    await expect(
      page.getByRole("heading", { name: "Partidos", level: 1 }),
    ).toBeVisible();

    // Click the logo/home link instead of "Inicio" text
    await page.locator('header a[href="/"]').click();
    await expect(page).toHaveURL("/");
  });
});
