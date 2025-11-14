import { expect, type Page } from "@playwright/test";

interface User {
  displayName: string;
  password: string;
  username: string;
}

export async function registerOrLogin(page: Page, input?: Partial<User>) {
  const user = input ?? {};
  user.username = user.username ?? "testusername";
  user.displayName = user.displayName ?? "Test User";
  user.password = user.password ?? "password123";

  await page.goto("/project2/register");

  await page.click('[data-testid="to-register"]');

  await page.fill('[data-testid="register-username"]', user.username);
  await page.fill('[data-testid="register-display-name"]', user.displayName);
  await page.fill('[data-testid="register-password"]', user.password);

  await page.click('[data-testid="register-submit"]');

  await page.click('[data-testid="user-menu"]');
  await expect(page.locator('[data-testid="user-menu-dropdown"]')).toContainText(user.username);
}
