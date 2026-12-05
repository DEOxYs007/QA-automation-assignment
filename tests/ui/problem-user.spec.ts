import { test, expect } from '../../src/fixtures';
import { password, users } from '../../src/config';

test('@regression problem_user product images match their products', { annotation: { type: 'known-defect', description: 'See BUG_REPORT.md and evidence/problem_user-inventory.png' } }, async ({ page }) => {
  test.fail(true, 'Confirmed problem_user image mismatch; expected to pass after the app defect is fixed');
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(users.problem);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  const sources = await page.locator('.inventory_item img').evaluateAll(images => images.map(image => (image as HTMLImageElement).currentSrc));
  expect(sources).toHaveLength(6);
  expect(new Set(sources).size).toBe(6);
});
