import { test, expect } from '../../src/fixtures';

test('@smoke add/remove and verify cart count and contents', async ({ page, inventory, cart }) => {
  const product = 'Sauce Labs Backpack';
  await inventory.addItem(product);
  await expect.poll(() => inventory.cartCount()).toBe(1);
  await cart.goto();
  await cart.expectCount(1);
  await expect.poll(() => cart.names()).toEqual([product]);
  await page.getByRole('button', { name: 'Remove' }).click();
  await cart.expectCount(0);
});

test('@regression checkout validation and order totals', async ({ page, inventory, cart, checkout }) => {
  await inventory.addItem('Sauce Labs Backpack');
  await cart.goto();
  await cart.checkout();
  await checkout.continue();
  await checkout.expectError('First Name is required');
  await checkout.fillInformation('Harsh', 'Sadhu', '380001');
  await checkout.continue();
  await checkout.expectTotals(29.99, 2.40, 32.39);
  await checkout.finish();
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});

test('@regression cart survives reload', async ({ page, inventory, cart }) => {
  await inventory.addItem('Sauce Labs Backpack');
  await page.reload();
  await cart.goto();
  await cart.expectCount(1);
  await expect.poll(() => cart.names()).toContain('Sauce Labs Backpack');
});

test('@regression sort options produce correct order', async ({ inventory }) => {
  await inventory.sortBy('lohi');
  const ascending = await inventory.prices();
  expect(ascending).toEqual([...ascending].sort((a, b) => a - b));
  await inventory.sortBy('hilo');
  const descending = await inventory.prices();
  expect(descending).toEqual([...descending].sort((a, b) => b - a));
});
