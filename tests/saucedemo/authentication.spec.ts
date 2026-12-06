import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Sign in successfully and reject a locked account', async ({ page }) => {
    // 1. Start from a fresh browser context at https://www.saucedemo.com with no authenticated session.
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByText('Swag Labs')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter username locked_out_user and password secret_sauce, then select Login.
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
    await expect(page).toHaveURL(/\/$/);

    // 3. Replace the username with standard_user, keep password secret_sauce, and select Login.
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
