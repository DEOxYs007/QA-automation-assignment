import { test as base, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { InventoryPage } from './pages/inventory.page';
import { CartPage } from './pages/cart.page';
import { CheckoutPage } from './pages/checkout.page';
import { password, users } from './config';

type Fixtures = { login: LoginPage; inventory: InventoryPage; cart: CartPage; checkout: CheckoutPage };
export const test = base.extend<Fixtures>({
  login: async ({ page }, use) => { await use(new LoginPage(page)); },
  inventory: async ({ page }, use) => { await use(new InventoryPage(page)); },
  cart: async ({ page }, use) => { await use(new CartPage(page)); },
  checkout: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  page: async ({ page }, use) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(users.standard);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByText('Products', { exact: true }).waitFor();
    await use(page);
  },
});
export { expect };
