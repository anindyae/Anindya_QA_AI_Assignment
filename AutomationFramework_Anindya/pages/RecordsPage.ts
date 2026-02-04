import { Page, Locator, expect } from '@playwright/test';

export class RecordsPage {
  readonly page: Page;
  readonly uploadInput: Locator;
  readonly recordsList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.uploadInput = page.locator('input[type="file"]');
    this.recordsList = page.locator('.records-list');
  }

  async uploadFile(path: string) {
    await this.uploadInput.setInputFiles(path);
    await expect(this.recordsList).toBeVisible({ timeout: 5000 });
  }
}
