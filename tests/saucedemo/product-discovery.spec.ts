import { test, expect } from '@playwright/test';

test.describe('Product Discovery', () => {
  test('Browse product details and sort the catalog', async ({ page }) => {
    // 1. From a fresh browser context, sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    const products = page.locator('[data-test="inventory-item"]');
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(products).toHaveCount(6);
    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();

    // 2. Open the Sauce Labs Backpack product using its name or image.
    await page.locator('[data-test="item-4-title-link"]').click();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-desc"]')).toContainText('sleek, streamlined Sly Pack');
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    // 3. Return to the catalog and choose Price (low to high) from Sort products.
    await page.locator('[data-test="back-to-products"]').click();
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(products).toHaveCount(6);
    await expect(products.first()).toContainText('Sauce Labs Onesie');
    await expect(products.first()).toContainText('$7.99');
    await expect(products.nth(1)).toContainText('Sauce Labs Bike Light');
    await expect(products.nth(1)).toContainText('$9.99');

    // 4. Choose Price (high to low) from Sort products.
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
    await expect(products).toHaveCount(6);
    await expect(products.first()).toContainText('Sauce Labs Fleece Jacket');
    await expect(products.first()).toContainText('$49.99');

    // 5. Choose Name (A to Z) from Sort products.
    await page.locator('[data-test="product-sort-container"]').selectOption('az');
    await expect(products).toHaveCount(6);
    await expect(products.first()).toContainText('Sauce Labs Backpack');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
