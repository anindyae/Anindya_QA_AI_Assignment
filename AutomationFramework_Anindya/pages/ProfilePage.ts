import { Page, Locator, expect } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('input[name="name"], input[placeholder*="Name" i], input[aria-label*="Name" i]').first();
    this.saveButton = page.locator('button:has-text("Save Changes"), button:has-text("Save"), button:has-text("Update")').first();
  }

  async updateName(name: string, firstNameValue?: string, lastNameValue?: string) {
    const nameVisible = await this.nameInput.isVisible().catch(() => false);
    if (nameVisible) {
      await this.nameInput.fill(name);
    } else {
      const firstNameInput = this.page.locator('input[name="firstName"], input[placeholder*="First" i]').first();
      const lastNameInput = this.page.locator('input[name="lastName"], input[placeholder*="Last" i]').first();
      if (firstNameValue && await firstNameInput.isVisible().catch(() => false)) {
        await firstNameInput.fill(firstNameValue);
      }
      if (lastNameValue && await lastNameInput.isVisible().catch(() => false)) {
        await lastNameInput.fill(lastNameValue);
      }
    }
    const saveVisible = await this.saveButton.isVisible().catch(() => false);
    if (saveVisible) {
      await this.saveButton.click();
      await this.page.waitForLoadState('networkidle');
    }
  }
}
