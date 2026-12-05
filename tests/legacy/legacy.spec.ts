import { test, expect } from '@playwright/test';
import { password, users } from '../../src/config';

// Legacy defects are documented in README.md. Tests use isolated pages, awaited actions,
// stable selectors, and assertions that can detect failures.
test.describe('legacy suite', () => {
  test('login works', { tag: '@regression' }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(users.standard);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('add item to cart', { tag: '@regression' }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(users.standard);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.getByRole('button', { name: /Cart, 1 items/ })).toBeVisible();
  });

  test('cart has two items', { tag: '@regression' }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(users.standard);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).nth(0).click();
    await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
    await expect(page.getByRole('button', { name: /Cart, 2 items/ })).toBeVisible();
    await page.getByRole('button', { name: /^Cart/ }).click();
    await expect(page.locator('.cart_item')).toHaveCount(2);
  });

  test('sort by price low to high', { tag: '@regression' }, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(users.standard);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');
    const texts = await page.locator('.inventory_item_price').allTextContents();
    const values = texts.map(text => Number(text.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });
});
