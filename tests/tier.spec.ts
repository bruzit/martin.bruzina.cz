import { expect, test } from "@playwright/test";
import { tier } from "./tier";

test("only builds of other tiers than prod show their tier", async ({ page }) => {
  for (const path of ["/", "/privacy", "/nonsense"]) {
    await page.goto(path);
    await expect(page.getByText(`${tier}: preview of martin.bruzina.cz`)).toHaveCount(tier === "prod" ? 0 : 1);
  }
});
