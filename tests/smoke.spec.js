const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('Theme changes and persists after reload', async ({ page }) => {
  const body = page.locator('body');
  const wasLight = await body.evaluate(el => el.classList.contains('light-mode'));
  const checkTheme = () => wasLight
    ? expect(body).not.toHaveClass(/light-mode/)
    : expect(body).toHaveClass(/light-mode/);
  await page.locator('#theme-toggle').click();
  await checkTheme();
  await page.reload();
  await expect(page.locator('#theme-toggle')).toBeVisible();
  await checkTheme();
  await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', String(!wasLight));
});
