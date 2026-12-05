import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  constructor(private readonly page: Page) { this.items = page.locator('.cart_item'); }
  async goto(): Promise<void> { await this.page.getByRole('button', { name: /^Cart/ }).click(); }
  async names(): Promise<string[]> { return this.page.locator('.inventory_item_name').allTextContents(); }
  async expectCount(count: number): Promise<void> { await expect(this.items).toHaveCount(count); }
  async checkout(): Promise<void> { await this.page.getByRole('button', { name: 'Checkout' }).click(); }
}
