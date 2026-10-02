import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPages';
import { HopDongPage } from '../pages/HopDong';

test.describe('Kiểm thử phân hệ Quản lý hợp đồng', () => {

  test('Tự động lấy danh sách và xem chi tiết một hợp đồng ngẫu nhiên', async ({ page }) => {
    // ---- BƯỚC 1: ĐĂNG NHẬP ----
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('trinh.vo', 'abcd@1234');
    await expect(page).toHaveURL(/.*giao-viec\/thong-ke-giao-viec-ca-nhan.*/);

    // ---- BƯỚC 2: ĐIỀU HƯỚNG VÀO TRANG HỢP ĐỒNG ----
    const hopDongPage = new HopDongPage(page);
    await hopDongPage.diDenTrangHopDong();
    // ---- BƯỚC 3: MỞ XEM CHI TIẾT HỢP ĐỒNG BẤT KỲ ----
    // Gọi hàm xem chi tiết (để trống tham số sẽ tự động random 1 hợp đồng)
    await hopDongPage.xemChiTietHopDong();
    await expect(page).toHaveURL(/.*hopDongId=.*/);
    // ---- BƯỚC 4: KIỂM TRA KẾT QUẢ (ASSERTION) ----
    // Kiểm tra URL hoặc tiêu đề/form thông tin của trang chi tiết
    // await expect(page).toHaveURL(/.*hop-đong.*/);
    await expect(page.locator('body')).not.toBeEmpty();
  });

  test('Xem chi tiết hợp đồng đầu tiên trên danh sách', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('trinh.vo', 'abcd@1234');

    const hopDongPage = new HopDongPage(page);
    await hopDongPage.diDenTrangHopDong();

    // Truyền index = 0 để cố định mở dòng đầu tiên
    await hopDongPage.xemChiTietHopDong(0);

    //await expect(page).toHaveURL(/.*hop-đong.*/);
    await expect(page).toHaveURL(/.*hopDongId=.*/);
  });
});