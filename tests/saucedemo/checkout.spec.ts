import { test, expect } from '@playwright/test';

test.describe('Checkout and Order Completion', () => {
  test('Validate required customer details and complete a purchase', async ({ page }) => {
    // 1. From a fresh browser context, sign in with standard_user / secret_sauce and add Sauce Labs Backpack to the cart.
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();

    // 2. Open the cart, select Checkout, and submit the Your Information form without entering any values.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');

    // 3. Enter Taylor as First Name and Tester as Last Name, leave ZIP/Postal Code blank, and select Continue.
    await page.locator('[data-test="firstName"]').fill('Taylor');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');

    // 4. Enter ZIP/Postal Code 10001 and select Continue.
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="payment-info-label"]')).toBeVisible();
    await expect(page.locator('[data-test="shipping-info-label"]')).toBeVisible();
    await expect(page.getByText('Free Pony Express Delivery!')).toBeVisible();
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $29.99');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $2.40');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');

    // 5. Select Finish.
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toContainText('Your order has been dispatched');
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
