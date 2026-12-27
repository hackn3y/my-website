const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

test('Theme icon reflects the selected theme', async ({ page }) => {
  const light = await page.locator('body').evaluate(body => body.classList.contains('light-mode'));
  await page.locator('#theme-toggle').click();
  await expect(page.locator('#theme-icon')).toHaveText(light ? '\u{1F319}' : '\u2600\uFE0F');
  await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', String(!light));
});

test('Mobile navigation closes after following a link', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.locator('#hamburger-menu').click();
  const menu = page.locator('#nav-menu');
  await expect(menu).toHaveClass(/active/);
  await menu.getByText('About', { exact: true }).click();
  await expect(menu).not.toHaveClass(/active/);
  await expect(page).toHaveURL(/#about$/);
});

test('Quick View closes and releases the page', async ({ page }) => {
  await page.locator('.product-card').first().click();
  const modal = page.locator('#quickview-modal');
  await expect(modal).toBeVisible();
  await modal.locator('.close-modal').click();
  await expect(modal).toBeHidden();
  await page.locator('#theme-toggle').click();
});

test('Contact form rejects missing fields', async ({ page }) => {
  await page.locator('#contact .submit-btn').click();
  await expect(page.locator('#contact :invalid:is(input, textarea)')).toHaveCount(3);
});

test('Project filters show matching projects', async ({ page }) => {
  for (const category of ['software', 'ml', 'embedded', 'featured', 'all']) {
    const button = page.locator('[data-filter="' + category + '"]');
    await button.click();
    await expect(button).toHaveClass(/active/);
    const cards = page.locator('.project-card');
    const matching = category === 'all' ? cards : page.locator('.project-card[data-category~="' + category + '"]');
    await expect(matching.first()).toBeVisible();
    await expect(page.locator('.project-card:visible')).toHaveCount(await matching.count());
  }
});

test('Newsletter accepts an email', async ({ page }) => {
  const email = page.locator('#newsletter input[name="EMAIL"]');
  await email.fill('newsletter@example.com');
  await expect(email).toHaveValue('newsletter@example.com');
  await expect(page.locator('#newsletter button[type="submit"]')).toBeEnabled();
});

test('Footer social links are visible', async ({ page }) => {
  for (const domain of ['instagram.com', 'x.com', 'linkedin.com']) {
    await expect(page.locator('footer a[href*="' + domain + '"]')).toBeVisible();
  }
});

test('Navigation adapts to viewport width', async ({ page }) => {
  for (const width of [375, 768, 1200]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.locator('#theme-toggle')).toBeVisible();
    await expect(page.locator(width <= 768 ? '#hamburger-menu' : '#nav-menu a').first()).toBeVisible();
  }
});

test('Heading, theme label and image alternatives', async ({ page }) => {
  await expect(page.locator('#theme-toggle')).toHaveAccessibleName(/mode/i);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.product-card').first()).toBeVisible();
  await expect(page.locator('img:not([alt])')).toHaveCount(0);
});
