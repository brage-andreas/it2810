import { expect, test } from "@playwright/test";

test("register and sign in", async ({ page }) => {
  await page.goto("/project2/register");

  await page.click('[data-testid="to-register"]');

  await page.fill('[data-testid="register-username"]', "testusername");
  await page.fill('[data-testid="register-display-name"]', "Test User");
  await page.fill('[data-testid="register-password"]', "password123");
  await page.click('[data-testid="register-submit"]');

  await page.click('[data-testid="user-menu"]');
  await expect(page.locator('[data-testid="user-menu-dropdown"]')).toContainText("testusername");
});
