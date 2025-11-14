import { test } from "@playwright/test";
import { registerOrLogin } from "./utils/auth-utils";
import { createSong } from "./utils/song-utils";

test("add song", async ({ page }) => {
  // User needs to be logged in to add a song
  await registerOrLogin(page);

  const songId = "2GpBrAoCwt48fxjgjlzMd4";

  await createSong(page, songId);

  await page.waitForURL(`**/song/${songId}`);
});
