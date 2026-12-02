import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPages';
import { ThongKeGiaoViecPage } from '../pages/GiaoViec';

test('Kiểm tra tính năng tìm kiếm thống kê', async ({ page }) => {
    // Đăng nhập
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('trinh.vo', 'abcd@1234');
    // Khởi tạo trang thống kê
    const thongKePage = new ThongKeGiaoViecPage(page);

    // Kịch bản 1: Tìm kiếm với Loại thống kê là "Tôi giao" và khoảng thời gian cụ thể
    await thongKePage.thucHienTimKiem('01/10/2026', '31/12/2026', 'Tôi giao');

    // Kiểm tra (Assert): Đảm bảo bảng có dữ liệu hoặc API trả về đúng
    await expect(page.locator('table')).toBeVisible();

    // Kịch bản 2: Chỉ tìm kiếm theo "Người giao" (Bỏ trống ngày)
    await thongKePage.thucHienTimKiem('', '', 'Người giao');
});