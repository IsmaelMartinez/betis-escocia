import { test, expect } from "./fixtures";

test.describe("Nosotros Page Happy Path", () => {
  test("should load successfully and display key elements", async ({
    page,
  }) => {
    // 2.5.1 Verify page loads successfully (HTTP 200)
    const response = await page.goto("/nosotros");
    expect(response?.status()).toBe(200);

    // 2.5.2 Assert visibility of key elements
    await expect(page.locator("h1", { hasText: "Nosotros" })).toBeVisible();
    await expect(
      page.getByText("Más que una peña, somos familia"),
    ).toBeVisible();
  });

  test("should navigate back to home page", async ({ page }) => {
    await page.goto("/nosotros");

    // 2.5.3 Verify basic navigation
    await page.locator('header a[href="/"]').click();
    await expect(page).toHaveURL("/");
  });
});
