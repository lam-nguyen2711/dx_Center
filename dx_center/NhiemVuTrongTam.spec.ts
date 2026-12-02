import { expect, test } from '@playwright/test';
import { LoaiKhoKhanPage } from '../pages/NhiemVuTrongTam';
import { LoginPage } from '../pages/loginPages';

test('TC01 - Mở form thêm mới loại khó khăn', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('trinh.vo', 'abcd@1234');
    await expect(page).toHaveURL(/.*giao-viec\/thong-ke-giao-viec-ca-nhan.*/);
    await page.waitForTimeout(5000);
    const loaiKhoKhan = new LoaiKhoKhanPage(page);

    // Thực hiện đăng nhập bằng Login POM hiện có
    // Hoặc sử dụng storageState đã cấu hình

    // Click Nhiệm vụ trọng tâm
    await loaiKhoKhan.moNhiemVuTrongTam();

    // Click Danh mục
    await loaiKhoKhan.moDanhMuc();

    // Click Loại khó khăn
    await loaiKhoKhan.moLoaiKhoKhan();

    // Click Thêm mới
    await loaiKhoKhan.moFormThemMoi();

    // Chờ 5 giây để quan sát kết quả
    await page.waitForTimeout(5000);


    // Dữ liệu kiểm thử
    const ten = `Khó khăn nhân sự - ${Date.now()}`;
    const moTa = 'Thiếu nhân sự triển khai dự án';
    const suDung = true;

    // Nhập thông tin vào popup
    await loaiKhoKhan.nhapThongTin(
        ten,
        moTa,
        suDung
    );

    // Nhấn lưu
    await loaiKhoKhan.luuThongTin();

    // Kiểm tra popup đã đóng
    await expect(loaiKhoKhan.formThemMoi).toBeHidden({
        timeout: 15000
    });

    // Kiểm tra bản ghi vừa tạo
    await loaiKhoKhan.kiemTraThemThanhCong(
        ten,
        moTa,
        suDung
    );
    await page.waitForTimeout(5000);
    // Tìm kiếm loại khó khăn
    await loaiKhoKhan.timKiemLoaiKhoKhan(
        'Khó khăn tài chính'
    );
    await page.waitForTimeout(5000);
});
