import { expect, test } from "@playwright/test";
import { registerOrLogin } from "./utils/auth-utils.ts";
import { createSong } from "./utils/song-utils.ts";

test("add review", async ({ page }) => {
  const userDisplayname = "Test User";
  const songId = "2GpBrAoCwt48fxjgjlzMd4";
  const review = "Great song!";
  const rating = "5";

  await registerOrLogin(page, { displayName: userDisplayname });

  await createSong(page, songId);

  await page.waitForURL(`**/song/${songId}`);

  await page.click('[data-testid="open-add-review-modal-button"]');

  await page.fill('[data-testid="review-textarea"]', review);
  await page.fill('[data-testid="rating-input"]', rating);

  await page.click('button[type="submit"]');

  await expect(page.locator('[data-testid="review-user-display-name"]')).toContainText(userDisplayname);
});
