const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('About and Skills navigation reaches the corresponding sections', async ({ page }) => {
  for (const id of ['about', 'skills']) {
    await page.locator('#nav-menu a[href$="#' + id + '"]').click();
    await expect(page.locator('#' + id)).toBeInViewport();
  }
  await expect(page.locator('.skill-card').first()).toBeVisible();
});
