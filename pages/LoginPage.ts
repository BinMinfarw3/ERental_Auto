

import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Tìm các phần tử trên trang erental2-dev
    this.emailInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[type="submit"]');
  }

async goto() {
    // Luôn đi từ trang chủ, hệ thống sẽ tự redirect sang trang Login phức tạp kia
    await this.page.goto('https://erental2-dev.epicpartner.vn/home');
    // Chờ cho đến khi URL chuyển sang trang api-dev
    await this.page.waitForURL(/.*api-dev.epicpartner.vn\/authenticate\/login.*/);
  }

  async login(user: string, pass: string) {
    await this.emailInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}