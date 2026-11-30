import { Page, Locator } from '@playwright/test';

export class ThongKeGiaoViecPage {
    readonly page: Page;
    readonly tuNgayInput: Locator;
    readonly denNgayInput: Locator;
    readonly loaiThongKeDropdown: Locator;
    readonly nutTimKiem: Locator;
    readonly menuTheoDoiGiaoViec: Locator;
    constructor(page: Page) {
        this.page = page;
        this.menuTheoDoiGiaoViec = page.locator('a[href*="/giao-viec/theo-doi-giao-viec"]').or(page.getByRole('link', { name: 'Theo dõi giao việc', exact: true }));

        // Định vị các trường dựa theo Nhãn (Label) hiển thị trên UI
        this.tuNgayInput = page.getByLabel('Từ ngày');
        this.denNgayInput = page.getByLabel('Đến ngày');

        // Định vị combobox Loại thống kê
        this.loaiThongKeDropdown = page.getByRole('combobox', { name: 'Loại thống kê' }).or(page.getByLabel('Loại thống kê'));

        // Định vị nút Tìm kiếm
        this.nutTimKiem = page.getByRole('button', { name: 'Tìm kiếm' });
    }

    /**
     * Hàm thực hiện tìm kiếm tổng hợp
     * @param tuNgay Chuỗi ngày bắt đầu (vd: '01/10/2026') - Bỏ trống nếu không nhập
     * @param denNgay Chuỗi ngày kết thúc (vd: '31/10/2026') - Bỏ trống nếu không nhập
     * @param loaiThongKe Tên tùy chọn trong dropdown (vd: 'Tôi giao', 'Người giao') - Bỏ trống nếu không đổi
     */
    async thucHienTimKiem(tuNgay?: string, denNgay?: string, loaiThongKe?: string) {
        // 1. Nhập Từ ngày
        if (tuNgay) {
            await this.tuNgayInput.click();
            await this.tuNgayInput.fill(tuNgay);
            await this.page.keyboard.press('Escape'); // Đóng popup lịch tránh che khuất UI
        }

        // 2. Nhập Đến ngày
        if (denNgay) {
            await this.denNgayInput.click();
            await this.denNgayInput.fill(denNgay);
            await this.page.keyboard.press('Escape');
        }      

        // 3. Chọn Loại thống kê
        if (loaiThongKe) {
            // Click mở dropdown
            await this.loaiThongKeDropdown.click();

            // Chờ menu xổ ra và chọn mục tương ứng (dùng exact: true để khớp chính xác tên)
            const tuyChon = this.page.getByRole('option', { name: loaiThongKe, exact: true })
                .or(this.page.locator('li').filter({ hasText: loaiThongKe }));
            await tuyChon.waitFor({ state: 'visible', timeout: 5000 });
            await tuyChon.click();
        }

        // 4. Bấm tìm kiếm
        await this.nutTimKiem.click();

        // 5. Đợi bảng dữ liệu load xong (chờ mạng ổn định)
        await this.page.waitForLoadState('networkidle');
    }
}