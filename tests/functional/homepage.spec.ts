import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Restaurant Name/);
    await expect(page.locator('h1')).toContainText('Welcome to Restaurant Name');
  });
});