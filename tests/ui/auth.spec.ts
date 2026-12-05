import { test, expect } from '../../src/fixtures';
import { password, users } from '../../src/config';

test('@smoke successful login reaches inventory', async ({ page }) => {
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('@regression locked-out user sees clear error', async ({ page, login }) => {
  await page.goto('/');
  await login.login(users.lockedOut, password);
  await login.expectError('locked out');
});

test('@regression invalid login is rejected', async ({ page, login }) => {
  await page.goto('/');
  await login.login(users.standard, 'wrong-password');
  await login.expectError('do not match');
});
