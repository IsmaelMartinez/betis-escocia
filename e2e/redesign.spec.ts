import { test, expect } from "./fixtures";

test.describe("Pages of the December 2026 redesign", () => {
  test("La Peña shows who we are and how to join", async ({ page }) => {
    await page.goto("/la-pena");
    await expect(
      page.getByRole("heading", { name: "La Peña", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Únete en tres pasos" }),
    ).toBeVisible();
    await page
      .getByRole("link", { name: "Guía para visitantes" })
      .first()
      .click();
    await page.waitForURL("**/visita");
    await expect(
      page.getByRole("heading", { name: "¿Vienes de visita?", level: 1 }),
    ).toBeVisible();
  });

  test("Historia keeps the legends and Joaquín closed until asked for", async ({
    page,
  }) => {
    await page.goto("/historia");
    await expect(
      page.getByRole("heading", { name: "Se inaugura la peña" }),
    ).toBeVisible();
    const legends = page.locator("#leyendas");
    const joaquin = page.locator("#joaquin");
    await expect(legends).toBeHidden();
    await expect(joaquin).toBeHidden();

    await page.getByText("Leyendas béticas").click();
    await expect(legends).toBeVisible();
    await expect(joaquin).toBeHidden();
  });

  test("the old Joaquín address opens his section", async ({ page }) => {
    await page.goto("/joaquin");
    await expect(page.locator("#joaquin")).toBeVisible();
    await expect(page.locator("#leyendas")).toBeHidden();
  });

  for (const [from, to, heading] of [
    ["/nosotros", "/la-pena", "La Peña"],
    ["/unete", "/la-pena", "La Peña"],
    ["/jugadores-historicos", "/historia", "Historia"],
    ["/joaquin", "/historia", "Historia"],
  ]) {
    test(`old address ${from} redirects to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to}(#.*)?$`));
      await expect(
        page.getByRole("heading", { name: heading, level: 1 }),
      ).toBeVisible();
    });
  }
});
