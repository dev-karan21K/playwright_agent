import { test, expect } from '@playwright/test';

test.describe('Cart Management', () => {
  test('Add, review, and remove products from the cart', async ({ page }) => {
    // 1. From a fresh browser context, sign in with standard_user / secret_sauce and confirm the cart is empty.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // 2. Add Sauce Labs Backpack from the inventory list, then add Sauce Labs Bike Light from its product detail page.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await page.locator('[data-test="item-0-title-link"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await expect(page.locator('[data-test="remove"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();

    // 3. Open the cart and review its contents.
    await page.locator('[data-test="shopping-cart-link"]').click();
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(2);
    const backpack = cartItems.filter({ hasText: 'Sauce Labs Backpack' });
    await expect(backpack).toContainText('$29.99');
    await expect(backpack.locator('.cart_quantity')).toHaveText('1');
    const bikeLight = cartItems.filter({ hasText: 'Sauce Labs Bike Light' });
    await expect(bikeLight).toContainText('$9.99');
    await expect(bikeLight.locator('.cart_quantity')).toHaveText('1');
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();

    // 4. Remove Sauce Labs Bike Light from the cart.
    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await expect(bikeLight).toHaveCount(0);
    await expect(backpack).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 5. Remove Sauce Labs Backpack and review the cart again.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(cartItems).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
