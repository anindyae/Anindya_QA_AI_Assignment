import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly registerLink: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly logoutButton: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator('button:has-text("Login"), a:has-text("Login"), [role="button"]:has-text("Login")').first();
    this.registerLink = page.locator('button:has-text("Sign Up"), a:has-text("Sign Up"), [role="button"]:has-text("Sign Up")').first();
    this.email = page.locator('input[name="email"], input[type="email"], input[id*="email"]').first();
    this.password = page.locator('input[name="password"], input[type="password"], input[id*="password"]').first();
    this.submit = page.locator('button:has-text("Sign In"), button:has-text("Login"), button[type="submit"]').first();
    this.logoutButton = page.locator('text=Logout, text=Sign Out, button:has-text("Logout"), button:has-text("Sign Out")').first();
    this.userMenu = page.locator('[aria-label*="account" i], [aria-label*="profile" i], button:has-text("Profile"), button:has-text("Account")').first();
  }

  async goto() {
    await this.page.goto('/login', { waitUntil: 'load' });
    if (await this.email.isVisible().catch(() => false)) {
      return;
    }
    await this.page.goto('/', { waitUntil: 'load' });
    if (await this.email.isVisible().catch(() => false)) {
      return;
    }
    const loginBtn = this.page.locator('button:has-text("Login"), a:has-text("Login")').first();
    if (await loginBtn.isVisible().catch(() => false)) {
      await loginBtn.click();
    }
    await this.email.waitFor({ state: 'visible', timeout: 10000 });
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToRegister() {
    await this.page.goto('/', { waitUntil: 'load' });
    await this.page.waitForSelector('button:has-text("Sign Up"), a:has-text("Sign Up")', { timeout: 20000 });
    const signUp = this.page.locator('button:has-text("Sign Up"), a:has-text("Sign Up")').first();
    if (await signUp.isVisible().catch(() => false)) {
      await signUp.click();
    } else {
      await this.page.goto('/register', { waitUntil: 'load' });
    }
    await this.page.waitForSelector('select[name="role"], input[name="firstName"], input[name="email"]', { timeout: 10000 });
  }

  /** Navigate to doctor registration (Join as Doctor on landing, or Register then select Doctor). */
  async goToDoctorRegister() {
    await this.page.goto('/', { waitUntil: 'load' });
    const joinAsDoctor = this.page.locator('a:has-text("Join as Doctor"), button:has-text("Join as Doctor")').first();
    const visible = await joinAsDoctor.isVisible().catch(() => false);
    if (visible) {
      await joinAsDoctor.click();
    } else {
      await this.goToRegister();
      await this.page.selectOption('select[name="role"]', 'doctor');
    }
    await this.page.waitForSelector('input[name="firstName"], input[name="email"], select[name="specialty"]', { timeout: 10000 });
  }

  async logout() {
    const directVisible = await this.logoutButton.isVisible().catch(() => false);
    if (directVisible) {
      await this.logoutButton.click();
      return;
    }
    const menuVisible = await this.userMenu.isVisible().catch(() => false);
    if (menuVisible) {
      await this.userMenu.click();
      await this.logoutButton.click();
    }
  }
}
