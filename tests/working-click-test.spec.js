const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('Open a blog post and return to the homepage', async ({ page }) => {
  const link = page.locator('.blog-card a').first();
  const href = await link.getAttribute('href');
  await link.click();
  await expect(page).toHaveURL(new URL(href, page.url()).href);
  await expect(page.locator('h1').first()).toBeVisible();
  await page.goBack();
  await expect(link).toBeVisible();
});
