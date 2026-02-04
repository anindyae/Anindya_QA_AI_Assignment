import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly upcomingSection: Locator;
  readonly medicalRecordsLink: Locator;
  readonly profileLink: Locator;
  readonly scheduleSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.upcomingSection = page.locator('text=Upcoming Appointments').first();
    this.scheduleSection = page.locator("text=Today's Appointments, text=Schedule, text=Today").first();
    this.medicalRecordsLink = page.getByRole('link', { name: /medical records/i }).first();
    this.profileLink = page.getByRole('link', { name: /profile/i }).first();
  }

  async waitForLoad(role: 'patient' | 'doctor' | 'any' = 'any') {
    if (role === 'patient') {
      await expect(this.upcomingSection).toBeVisible({ timeout: 8000 });
      return;
    }
    if (role === 'doctor') {
      const heading = this.page.getByRole('heading', { name: /today's appointments|schedule|today/i }).first();
      await Promise.race([
        heading.waitFor({ state: 'visible', timeout: 8000 }),
        this.scheduleSection.waitFor({ state: 'visible', timeout: 8000 })
      ]).catch(() => {});
      return;
    }
    await Promise.race([
      this.upcomingSection.waitFor({ state: 'visible', timeout: 8000 }),
      this.scheduleSection.waitFor({ state: 'visible', timeout: 8000 })
    ]).catch(() => {});
  }
}
