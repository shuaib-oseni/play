import { test, expect } from '@playwright/test';

for (let i = 0; i < 40; i++) {
  test(`homepage loads ${i}`, async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
  });
}