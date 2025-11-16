import { expect, test } from "@playwright/test";
import { registerOrLogin } from "./utils/auth-utils.ts";
import { createSong } from "./utils/song-utils.ts";

test("search song", async ({ page }) => {
  const songId = "70C4NyhjD5OZUMzvWZ3njJ";
  const songName = "Piano Man";
  const invalidSearchTerm = "Bohemian Rhapsody";

  await registerOrLogin(page);
  await createSong(page, songId);

  await page.goto("/project2/songs");

  await page.fill('[data-testid="music-search-input"]', invalidSearchTerm);
  await expect(page.locator('[data-testid="song-card"]')).toHaveCount(0);

  await page.fill('[data-testid="music-search-input"]', songName);
  const songTitles = page.locator('[data-testid="song-card-title"]');
  await expect(songTitles.filter({ hasText: songName })).toHaveCount(1);
});
