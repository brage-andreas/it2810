import { type Page } from "@playwright/test";

export async function createSong(page: Page, songId: string) {
  await page.goto("/project2/songs");
  await page.click('[data-testid="open-add-song-modal-button"]');

  await page.fill('[data-testid="spotify-url-input"]', `https://open.spotify.com/track/${songId}`);

  await page.waitForSelector('[data-testid="spotify-track-embed"]');
  await page.click('button[type="submit"]');
}
