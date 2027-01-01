import { expect, test } from '@playwright/test';

test('homepage loads with the site title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Alireza Jalili/, { timeout: 30_000 });
});

test('portfolio pages render', async ({ page }) => {
  for (const path of ['/', '/experience', '/education', '/project']) {
    const response = await page.goto(path);
    expect(response?.status(), `${path} responded OK`).toBeLessThan(400);
  }
});

test('technologies section renders', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('text=Frontend Technology').first();
  await expect(section).toBeVisible({ timeout: 30_000 });
});
