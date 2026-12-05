import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}
  async fillInformation(first: string, last: string, postal: string): Promise<void> {
    await this.page.getByLabel('First Name').fill(first);
    await this.page.getByLabel('Last Name').fill(last);
    await this.page.getByLabel('Zip/Postal Code').fill(postal);
  }
  async continue(): Promise<void> { await this.page.getByRole('button', { name: 'Continue' }).click(); }
  async expectError(message: string): Promise<void> { await expect(this.page.getByRole('alert')).toContainText(message); }
  async expectTotals(subtotal: number, tax: number, total: number): Promise<void> {
    await expect(this.page.locator('.summary_subtotal_label')).toContainText(subtotal.toFixed(2));
    await expect(this.page.locator('.summary_tax_label')).toContainText(tax.toFixed(2));
    await expect(this.page.locator('.summary_total_label')).toContainText(total.toFixed(2));
  }
  async finish(): Promise<void> { await this.page.getByRole('button', { name: 'Finish' }).click(); }
}
