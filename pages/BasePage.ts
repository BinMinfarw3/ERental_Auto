// import { Page } from '@playwright/test';

// export class BasePage {
//   protected page: Page;

//   constructor(page: Page) {
//     this.page = page;
//   }

//   async navigate(path: string = '') {
//     await this.page.goto(path);
//   }

//   async waitForLoad() {
//     await this.page.waitForLoadState('networkidle');
//   }
// }

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC_01: Quy trình đăng nhập SSO qua Identity Server', async ({ page }) => {
  const loginPage = new LoginPage(page);

  // 1. Đi tới trang chủ và đợi chuyển hướng sang trang Login SSO
  await loginPage.goto();

  // 2. Thực hiện đăng nhập tại trang SSO
  await loginPage.login('epic', 'Abcd!234');

  // 3. Đợi hệ thống xử lý callback và quay về trang Erental
  // Playwright sẽ đợi cho đến khi URL chứa 'erental2-dev'
  await page.waitForURL('**/home**'); 

  // 4. Assert: Kiểm tra xem đã đăng nhập thành công chưa (ví dụ check tên user hiển thị)
  const userProfile = page.locator('Epic');
  await expect(userProfile).toBeVisible();
});