import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Module Đăng nhập Erental', () => {
  
  test('TC_01: Đăng nhập thành công', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    
    // Thực hiện đăng nhập
    await login.login('epic', 'Abcd!234');

    // Kiểm tra kết quả: Nếu đăng nhập đúng, URL sẽ thay đổi hoặc xuất hiện dashboard
    await expect(page).toHaveURL(/.*dashboard|.*home/); 
  });

  test('TC_02: Đăng nhập thất bại - Sai tài khoản', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('admin@gmail.com', 'wrong_pass');

    // Check trường hợp tài khoản không tồn tại
    const errorMsg = page.getByText('Tài khoản không tồn tại');
    await expect(errorMsg).toBeVisible({ timeout: 5000 });
  });

  test('TC_03: Đăng nhập thất bại - Sai mật khẩu', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('epic', 'wrong_pass');

    // Check trường hợp mật khẩu không chính xác
    await expect(page.getByText('Mật khẩu không chính xác')).toBeVisible();
  });

  test('TC_04: Đăng nhập thất bại - Không nhập thông tin Username', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('', 'Abcd!234');    

    await expect(page.getByText('Tài khoản không được để trống')).toBeVisible();
  });

  test('TC_05: Đăng nhập thất bại - Không nhập thông tin Password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('epic', '');
    
    // Check trường hợp không nhập mật khẩu
    await expect(page.getByText('Mật khẩu không được để trống')).toBeVisible();
  });

});