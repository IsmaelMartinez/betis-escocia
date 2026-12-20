import { test, expect } from "./fixtures";

test.describe("Clasificacion Page Happy Path", () => {
  test("should load successfully and display key elements", async ({
    page,
  }) => {
    // 2.3.1 Verify page loads successfully (HTTP 200)
    const response = await page.goto("/clasificacion");
    expect(response?.status()).toBe(200);

    // 2.3.2 Assert visibility of key elements
    await expect(
      page.getByRole("heading", { name: "Clasificación", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("La Liga", { exact: true })).toBeVisible();

    // Either the table or the "unavailable" notice, depending on whether
    // football-data.org answered; never React's raw error text.
    await expect(
      page.getByRole("table").or(page.getByText("Clasificación no disponible")),
    ).toBeVisible();
    await expect(page.getByText(/Minified React error/)).toHaveCount(0);
  });

  test("should navigate back to home page", async ({ page }) => {
    await page.goto("/clasificacion");

    // 2.3.3 Verify basic navigation
    await page.locator('header a[href="/"]').click();
    await expect(page).toHaveURL("/");
  });
});
