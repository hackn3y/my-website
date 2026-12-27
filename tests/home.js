const { expect } = require('@playwright/test');

async function openHome(page) {
  const header = page.waitForResponse(response =>
    response.url().endsWith('/partials/header.html'));
  await page.goto('/index.html', { waitUntil: 'domcontentloaded' });
  expect((await header).ok()).toBe(true);
  await expect(page.locator('#theme-toggle')).toBeVisible();
}

module.exports = { openHome };
