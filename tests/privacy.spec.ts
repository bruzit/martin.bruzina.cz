import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("footer links to the privacy page", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy");
});

test("privacy page names the controller and is not indexed", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("definition").first()).toContainText("IČO 75597381");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`privacy page has no accessibility violations in ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/privacy");
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  });
}
