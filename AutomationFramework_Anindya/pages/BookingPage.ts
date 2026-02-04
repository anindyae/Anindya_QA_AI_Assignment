import { Page, Locator, expect } from '@playwright/test';

export class BookingPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly specialtySelect: Locator;
  readonly searchButton: Locator;
  readonly resultsList: Locator;
  readonly bookButton: Locator;
  readonly doctorCard: Locator;
  readonly slotButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('input[placeholder*="Search" i], input[aria-label*="Search" i], input[name*="search" i]').first();
    this.specialtySelect = page.locator('select[name*="specialty" i], select[aria-label*="specialty" i]').first();
    this.searchButton = page.locator('button:has-text("Search"), button:has-text("Apply"), button:has-text("Find")').first();
    this.resultsList = page.locator('.doctor-list, .doctor-card, [data-test*="doctor"], [class*="doctor"]').first();
    this.bookButton = page.locator('button:has-text("Book"), button:has-text("Schedule"), button:has-text("Select")').first();
    this.doctorCard = page.locator('.doctor-card, [data-test*="doctor"], [class*="doctor"]').first();
    this.slotButton = page.locator('button:has-text("Select Slot"), button:has-text("Select"), button:has-text("Choose Slot"), button:has-text("Book")').first();
  }

  async searchDoctor(keyword: string) {
    const searchVisible = await this.searchInput.isVisible().catch(() => false);
    if (searchVisible) {
      await this.searchInput.fill(keyword);
      await this.page.keyboard.press('Enter');
    } else if (await this.specialtySelect.isVisible().catch(() => false)) {
      await this.specialtySelect.selectOption({ label: new RegExp(keyword, 'i') });
      if (await this.searchButton.isVisible().catch(() => false)) {
        await this.searchButton.click();
      }
    }
    await expect(this.resultsList).toBeVisible({ timeout: 8000 });
  }

  async bookFirstAvailable() {
    await this.bookButton.waitFor({ state: 'visible', timeout: 8000 });
    await this.bookButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectDoctorAndSlot() {
    await this.doctorCard.waitFor({ state: 'visible', timeout: 8000 });
    await this.doctorCard.click();
    await this.slotButton.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    if (await this.slotButton.isVisible().catch(() => false)) {
      await this.slotButton.click();
    }
    await this.page.waitForLoadState('networkidle');
  }
}
