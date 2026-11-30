import { Page, Locator } from '@playwright/test';

export class HopDongPage {
  readonly page: Page;
  readonly menuQuanLyHopDong: Locator;
  readonly danhSachDong: Locator;
  readonly nutChiTiet: Locator;

  constructor(page: Page) {
    this.page = page;
    // 1. Menu điều hướng đến phân hệ Quản lý hợp đồng
    this.menuQuanLyHopDong = page.locator('a[href*="quan-ly-hop-đong/hop-đong"]').or(
      page.getByRole('link', { name: 'Quản lý hợp đồng' })
    );
    // 2. Định vị toàn bộ các hàng trong bảng dữ liệu
    this.danhSachDong = page.locator('table tbody tr');

    // 3. Định vị item "Chi tiết" trong menu popup Material-UI
    this.nutChiTiet = page.getByRole('menuitem', { name: 'Chi tiết' }).or(
      page.getByText('Chi tiết', { exact: true })
    );
  }
  /**
   * Điều hướng vào trang danh sách Hợp đồng
   */
  async diDenTrangHopDong() {
    await this.menuQuanLyHopDong.first().click();
    await this.page.waitForLoadState('networkidle');
    await this.page.locator('table').waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Lấy tổng số lượng dòng hợp đồng hiện có trên bảng
   */
  async layTongSoHopDong(): Promise<number> {
    await this.page.locator('table').waitFor({ state: 'visible' });
    return await this.danhSachDong.count();
  }
  /**
   * Xem chi tiết một hợp đồng
   * @param index Thứ tự dòng cần xem (tính từ 0). Nếu bỏ trống sẽ tự động chọn ngẫu nhiên.
   */
async xemChiTietHopDong(index?: number) {
    const tongSoDong = await this.layTongSoHopDong();

    if (tongSoDong === 0) {
      throw new Error('Bảng hợp đồng không có dữ liệu để xem chi tiết.');
    }
    // 1. Xác định dòng được chọn
    const viTri = index !== undefined ? index : Math.floor(Math.random() * tongSoDong);
    const dongDuocChon = this.danhSachDong.nth(viTri);
    const tenHopDong = await dongDuocChon.locator('td').nth(1).innerText();
    console.log(`Đang mở chi tiết hợp đồng ở dòng thứ ${viTri + 1}: ${tenHopDong.replace(/\n/g, ' - ')}`);
    // 2. Định vị nút ba chấm: tìm button có icon bên trong dòng đó
    const nutBaCham = dongDuocChon.locator('button').last();
    await nutBaCham.scrollIntoViewIfNeeded();
    // 3. Click trực tiếp vào nút ba chấm để mở menu (bật force nếu cần)
    await nutBaCham.click({ force: true });
    // 4. Định vị mục "Chi tiết" trong menu vừa xổ ra
    const itemChiTiet = this.page.getByRole('menuitem', { name: 'Chi tiết' })
      .or(this.page.locator('.MuiMenuItem-root').filter({ hasText: 'Chi tiết' }))
      .or(this.page.getByText('Chi tiết', { exact: true }));
    // 5. Chờ menu hiển thị và bấm vào
    await itemChiTiet.first().waitFor({ state: 'visible', timeout: 10000 });
    await itemChiTiet.first().click();
    // 6. Chờ tải xong trang chi tiết
    await this.page.waitForLoadState('networkidle');
  }
  
}