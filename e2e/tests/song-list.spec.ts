import { expect, test } from "@playwright/test";
import { registerOrLogin } from "./utils/auth-utils.ts";
import { createSong } from "./utils/song-utils.ts";

test.describe("song list", () => {
  test("search song shows song card of searched song", async ({ page }) => {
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

  test("infinite scroll should load more songs", async ({ page }) => {
    await page.goto("/project2/songs");

    const songs = page.locator('[data-testid="song-card"]');
    const initialCount = await songs.count();

    await expect
      .poll(async () => {
        return songs.count();
      })
      .toBeGreaterThan(0);

    await page.evaluate(() => {
      return window.scrollTo(0, document.body.scrollHeight);
    });

    await expect
      .poll(async () => {
        return songs.count();
      })
      .toBeGreaterThan(initialCount);

    const newCount = await songs.count();
    expect(newCount).toBeGreaterThan(initialCount);
  });

  test("filter by artist limits results to selected artist", async ({ page }) => {
    await registerOrLogin(page);

    // Create 2 songs by different artists
    await createSong(page, "70C4NyhjD5OZUMzvWZ3njJ"); // Billy Joel
    await createSong(page, "6rqhFgbbKwnb9MLmUQDhG6"); // Pink Floyd

    await page.goto("/project2/songs");

    const artistInput = page.locator('input[placeholder="Filter by artist"]');
    await artistInput.click();
    await artistInput.fill("Billy");

    await page.getByRole("option").filter({ hasText: "Billy Joel" }).click();

    const cards = page.locator('[data-testid="song-card-title"]');

    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveText(/piano man/i);
  });

  test("song order by changes song order", async ({ page }) => {
    await registerOrLogin(page);

    const song1Id = "7qv09SMCxbRBvLS9Aw0C7q";
    const song1Name = "Stecak";

    const song2Id = "3FYdPFaahqGxoYRUT75C5R";
    const song2Name = "Stari Ras";

    await createSong(page, song1Id);
    await createSong(page, song2Id);

    await page.goto("/project2/songs");

    const sortTrigger = page.getByRole("button", { name: "Sort songs by" });
    await expect(sortTrigger).toBeVisible();
    await sortTrigger.click();

    const dateAddedOption = page.getByRole("option", { name: "Date added" });
    await expect(dateAddedOption).toBeVisible();

    await dateAddedOption.click();

    await expect(dateAddedOption).toBeHidden();

    await page.waitForLoadState("networkidle");

    const titles = await page.locator('[data-testid="song-card-title"]').allInnerTexts();

    expect(titles.length).toBeGreaterThanOrEqual(2);

    const firstTitle = titles[0];
    const secondTitle = titles[1];

    expect(firstTitle).toContain(song2Name);
    expect(secondTitle).toContain(song1Name);
  });

  test("favorites filter shows only favorited songs", async ({ page }) => {
    await registerOrLogin(page);

    const songId = "5GUCglgkf05bFZbSFhBLRT";
    const songName = "Durdevi stupovi";

    await createSong(page, songId);

    await page.goto("/project2/songs");

    await page.fill('[data-testid="music-search-input"]', songName);
    await expect(page.locator('[data-testid="song-card"]')).toHaveCount(1);

    await page.getByTestId("toggle-favorite-filter-button").click();

    await expect(page.locator('[data-testid="song-card"]')).toHaveCount(0);

    await page.getByTestId("toggle-favorite-filter-button").click();

    const card = page.locator('[data-testid="song-card"]').first();
    await card.getByTestId("toggle-favorite-button").click();

    await page.getByTestId("toggle-favorite-filter-button").click();

    const cards = page.locator('[data-testid="song-card"]');
    await expect(cards).toHaveCount(1);

    const title = await cards.locator('[data-testid="song-card-title"]').textContent();
    expect(title).toContain(songName);
  });

  test("clear all filters resets full list", async ({ page }) => {
    await page.goto("/project2/songs");

    const invalidSongName = "InvalidSongName12345";

    await page.fill('[data-testid="music-search-input"]', invalidSongName);

    await expect(page.locator('[data-testid="song-card"]')).toHaveCount(0);

    await page.getByRole("button", { name: /Clear all filters/i }).click();

    await expect
      .poll(async () => {
        return page.locator('[data-testid="song-card"]').count();
      })
      .toBeGreaterThan(0);
  });

  test("displays empty state when no songs match filters", async ({ page }) => {
    await registerOrLogin(page);

    await page.goto("/project2/songs");

    await page.fill('[data-testid="music-search-input"]', "zzzzzzzzzz");
    await page.waitForTimeout(350);

    await expect(page.getByText("No songs found.")).toBeVisible();
  });

  test("unauthenticated user sees sign-in message instead of add button", async ({ page }) => {
    await page.goto("/project2/songs");

    await expect(page.getByText(/sign in to add more songs/i)).toBeVisible();
    await expect(page.getByTestId("open-add-song-modal-button")).toHaveCount(0);
  });

  test("authenticated user sees add song button", async ({ page }) => {
    await registerOrLogin(page);
    await page.goto("/project2/songs");

    await expect(page.getByTestId("open-add-song-modal-button")).toBeVisible();
  });

  test("artist combobox only shows artists related to filtered songs", async ({ page }) => {
    await registerOrLogin(page);

    await createSong(page, "0MC6LfBcq3EgLMThwvpZHj"); // Viraha — Catharsis
    await createSong(page, "2hmovZ9uzMLqkA9AO8AbEw"); // Calcou — Closer

    await page.goto("/project2/songs");

    const artistInput = page.locator('input[placeholder="Filter by artist"]');

    await artistInput.click();

    const visibleOptions = page.getByRole("option");
    const initialCount = await visibleOptions.count();
    expect(initialCount).toBeGreaterThan(1);

    // Close combobox
    await page.keyboard.press("Escape");

    await page.fill('[data-testid="music-search-input"]', "Catharsis");
    await page.waitForLoadState("networkidle");
    const songTitles = page.locator('[data-testid="song-card-title"]');
    await expect(songTitles.filter({ hasText: "Catharsis" })).toHaveCount(1);

    await artistInput.click();

    const filteredOptions = page.getByRole("option").filter({ has: page.locator(":visible") });
    const filteredCount = await filteredOptions.count();

    expect(filteredCount).toBe(1);
  });

  test("can filter by song title and artist", async ({ page }) => {
    await registerOrLogin(page);

    await createSong(page, "70C4NyhjD5OZUMzvWZ3njJ");
    await createSong(page, "6rqhFgbbKwnb9MLmUQDhG6");

    await page.goto("/project2/songs");

    await page.fill('[data-testid="music-search-input"]', "Piano");

    const artistInput = page.locator('input[placeholder="Filter by artist"]');
    await artistInput.click();
    await artistInput.fill("Billy");
    await page.getByRole("option").filter({ hasText: "Billy Joel" }).click();

    const cards = page.locator('[data-testid="song-card-title"]');

    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveText(/piano man/i);
  });

  test("clicking a song card navigates to the song page", async ({ page }) => {
    await registerOrLogin(page);

    const songId = "70C4NyhjD5OZUMzvWZ3njJ"; // Piano Man
    await createSong(page, songId);

    await page.goto("/project2/songs");

    const card = page.locator('[data-testid="song-card"]').first();
    await card.click();

    await page.waitForURL("**/song/*");
  });

  test("shows skeleton while initial songs are loading", async ({ page }) => {
    await page.goto("/project2/songs");

    const skeletons = page.locator('[data-testid="song-card-bottom-section"]').locator("..").locator(".animate-pulse");
    const skeletonCount = await skeletons.count();

    expect(skeletonCount).toBeGreaterThan(0);
  });

  test("favorite button is hidden for unauthenticated users", async ({ page }) => {
    await page.goto("/project2/songs");

    await expect(page.getByTestId("toggle-favorite-button")).toHaveCount(0);
  });
});
