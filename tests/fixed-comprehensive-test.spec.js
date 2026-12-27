const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('Mobile menu opens and closes with the toggle', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  const button = page.locator('#hamburger-menu');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#nav-menu')).toHaveClass(/active/);
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#nav-menu')).not.toHaveClass(/active/);
});
