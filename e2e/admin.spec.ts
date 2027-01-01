import { expect, test } from '@playwright/test';
import { loginAsAdmin } from './admin-auth';

test('unauthenticated user is redirected away from /admin', async ({ page }) => {
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/signin/, { timeout: 15_000 });
});

test.describe('authenticated admin', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsAdmin(page);
  });

  test('admin dashboard renders', async ({ page }) => {
    await page.goto('/admin');
    await expect(page.getByText(/Welcome back/)).toBeVisible({ timeout: 30_000 });
    await expect(page.getByRole('link', { name: /Technologies/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /SEO/ })).toBeVisible();
  });

  test('technology admin list and form render', async ({ page }) => {
    await page.goto('/admin/technology');
    await expect(page.getByRole('heading', { name: 'Technologies' })).toBeVisible({ timeout: 30_000 });

    await page.getByRole('link', { name: /Add Technology/ }).click();
    await expect(page).toHaveURL(/\/admin\/technology\/new/);
    await expect(page.getByRole('heading', { name: 'Add Technology' })).toBeVisible({ timeout: 30_000 });
  });

  test('seo form renders', async ({ page }) => {
    await page.goto('/admin/seo');
    await expect(page.getByRole('heading', { name: 'SEO', exact: true })).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText('Description (English)')).toBeVisible();
    await expect(page.getByText('Separate keywords with commas')).toBeVisible();
  });
});
