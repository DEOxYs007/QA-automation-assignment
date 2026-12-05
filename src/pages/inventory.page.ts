import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly items: Locator;
  readonly sort: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('.inventory_item');
    this.sort = page.getByRole('combobox', { name: 'Sort products' });
    this.cartLink = page.getByRole('button', { name: /^Cart/ });
  }

  async expectLoaded(): Promise<void> { await expect(this.page.getByText('Products', { exact: true })).toBeVisible(); }
  async names(): Promise<string[]> { return this.page.locator('.inventory_item_name').allTextContents(); }
  async prices(): Promise<number[]> {
    const values = await this.page.locator('.inventory_item_price').allTextContents();
    return values.map(value => Number(value.replace('$', '')));
  }
  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> { await this.sort.selectOption(value); }
  async addItem(name: string): Promise<void> {
    const item = this.items.filter({ hasText: name });
    await item.getByRole('button', { name: 'Add to cart' }).click();
  }
  async removeItem(name: string): Promise<void> {
    const item = this.items.filter({ hasText: name });
    await item.getByRole('button', { name: 'Remove' }).click();
  }
  async cartCount(): Promise<number> {
    const label = await this.cartLink.textContent();
    const count = Number(label?.trim());
    return Number.isFinite(count) ? count : 0;
  }
}
