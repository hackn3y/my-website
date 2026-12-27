const { test, expect } = require('@playwright/test');
const { openHome } = require('./home');

test.beforeEach(async ({ page }) => openHome(page));

async function addProduct(page) {
  await page.locator('[data-add-to-cart]').first().click();
  await expect(page.locator('#cart-count')).toHaveText('1');
}

test('Cart button is visible in header', async ({ page }) => {
  await expect(page.locator('#cart-link')).toBeVisible();
});

test('Add to Cart updates badge', async ({ page }) => {
  await expect(page.locator('#cart-count')).toBeHidden();
  await addProduct(page);
  await expect(page.locator('#cart-count')).toBeVisible();
});

test('Cart opens with the selected item', async ({ page }) => {
  await addProduct(page);
  await page.locator('#cart-link').click();
  await expect(page.locator('#checkout-modal')).toBeVisible();
  await expect(page.locator('#cart-items .checkout-item')).toHaveCount(1);
});

test('Cart persists after reload', async ({ page }) => {
  await addProduct(page);
  await page.reload();
  await expect(page.locator('#cart-count')).toHaveText('1');
});

test('Clear cart empties the cart', async ({ page }) => {
  await addProduct(page);
  await page.locator('#cart-link').click();
  await page.locator('#clear-cart').click();
  await expect(page.locator('#cart-count')).toBeHidden();
  await expect(page.locator('#cart-items .checkout-item')).toHaveCount(0);
});

test('Quick View adds to cart', async ({ page }) => {
  await page.locator('.product-card').first().click();
  await expect(page.locator('#quickview-modal')).toBeVisible();
  await page.locator('#quickview-add').click();
  await expect(page.locator('#cart-count')).toBeVisible();
  await expect(page.locator('#cart-count')).toHaveText('1');
});
