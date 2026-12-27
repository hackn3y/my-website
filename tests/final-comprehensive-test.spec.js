const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('Contact form accepts valid entries without submitting', async ({ page }) => {
  await page.locator('#name').fill('Test User');
  await page.locator('#email').fill('test@example.com');
  await page.locator('#message').fill('Test message');
  await expect(page.locator('#contact form:valid')).toBeVisible();
  await expect(page.locator('#contact .submit-btn')).toBeEnabled();
});
