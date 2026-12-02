
import { Page, Locator, expect } from '@playwright/test';

export class LoaiKhoKhanPage {

  readonly page: Page;

  // Locator menu
  readonly menuNhiemVuTrongTam: Locator;
  readonly menuDanhMuc: Locator;
  readonly menuLoaiKhoKhan: Locator;

  // Locator thêm mới
  readonly nutThemMoi: Locator;
  readonly formThemMoi: Locator;
  readonly tenInput: Locator;
  readonly moTaInput: Locator;
  readonly suDungCheckbox: Locator;
  readonly nutLuu: Locator;
  readonly nutTroVe: Locator;
  readonly timKiemInput: Locator;
  constructor(page: Page) {

    this.page = page;

    // Menu nhiệm vụ trọng tâm
    this.menuNhiemVuTrongTam = page.locator(
      '#navbar a[href$="/nhiem-vu-trong-tam/tra-cuu"]'
    );

    // Menu danh mục
    this.menuDanhMuc = page.getByText(
      'Danh mục',
      { exact: true }
    );

    // Menu loại khó khăn
    this.menuLoaiKhoKhan = page.locator(
      'a[href$="/danh-muc/loai-kho-khan"]'
    );

    // Nút thêm mới
    this.nutThemMoi = page.getByRole('button', {
      name: 'Thêm mới',
      exact: true
    });

    // Popup thêm mới
    this.formThemMoi = page.getByRole('dialog', {
      name: 'Thêm mới'
    });

    // Ô nhập tên trong popup
    this.tenInput = this.formThemMoi.getByRole(
      'textbox',
      { name: /^Tên/ }
    );

    // Ô nhập mô tả trong popup
    this.moTaInput = this.formThemMoi.getByLabel(
      'Mô tả'
    );

    // Checkbox sử dụng
    this.suDungCheckbox = this.formThemMoi.getByRole(
      'checkbox',
      { name: 'Sử dụng' }
    );

    // Nút lưu
    this.nutLuu = this.formThemMoi.getByRole('button', {
      name: 'Lưu',
      exact: true
    });

    // Nút trở về
    this.nutTroVe = this.formThemMoi.getByRole('button', {
      name: 'Trở về',
      exact: true
    });
    this.timKiemInput = page.getByPlaceholder(
      'Tìm kiếm...',
      { exact: true }
    );


  }

  // 1. Mở nhiệm vụ trọng tâm
  async moNhiemVuTrongTam() {

    await expect(this.menuNhiemVuTrongTam).toHaveCount(1);

    await this.menuNhiemVuTrongTam.click();

    await expect(this.page).toHaveURL(
      /\/nhiem-vu-trong-tam\/tra-cuu/
    );

    await expect(this.menuDanhMuc).toBeVisible();
  }

  // 2. Mở danh mục
  async moDanhMuc() {

    if (!(await this.menuLoaiKhoKhan.isVisible())) {

      await this.menuDanhMuc.click();
    }

    await expect(this.menuLoaiKhoKhan).toBeVisible();
  }

  // 3. Mở loại khó khăn
  async moLoaiKhoKhan() {

    await this.menuLoaiKhoKhan.click();

    await expect(this.page).toHaveURL(
      /\/danh-muc\/loai-kho-khan/
    );

    await expect(this.nutThemMoi).toBeVisible();
  }

  // 4. Mở popup thêm mới
  async moFormThemMoi() {

    if (!(await this.formThemMoi.isVisible())) {

      await this.nutThemMoi.click();
    }

    await expect(this.formThemMoi).toBeVisible();
  }

  // 5. Nhập thông tin
  async nhapThongTin(
    ten: string,
    moTa: string = '',
    suDung: boolean = true
  ) {

    await expect(this.formThemMoi).toBeVisible();

    await this.tenInput.fill(ten);

    await this.moTaInput.fill(moTa);

    await this.suDungCheckbox.setChecked(suDung);
  }

  // 6. Lưu thông tin
  async luuThongTin() {

    await this.nutLuu.click();
  }

  // 7. Hủy thêm mới
  async huyThemMoi() {

    await this.nutTroVe.click();

    await expect(this.formThemMoi).toBeHidden();
  }

  // 8. Thêm mới loại khó khăn
  async themLoaiKhoKhan(
    ten: string,
    moTa: string = '',
    suDung: boolean = true
  ) {

    await this.moFormThemMoi();

    await this.nhapThongTin(ten, moTa, suDung);

    await this.luuThongTin();

    await expect(this.formThemMoi).toBeHidden({
      timeout: 15000
    });
  }

  // 9. Kiểm tra bản ghi vừa tạo
  async kiemTraThemThanhCong(
    ten: string,
    moTa: string,
    suDung: boolean
  ) {

    const dongDuLieu = this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', {
        name: ten,
        exact: true
      })
    });

    await expect(dongDuLieu).toBeVisible({
      timeout: 15000
    });

    await expect(dongDuLieu).toContainText(moTa);

    const checkbox = dongDuLieu.getByRole('checkbox');

    if (suDung) {

      await expect(checkbox).toBeChecked();

    } else {

      await expect(checkbox).not.toBeChecked();
    }
  }
  // Tìm kiếm loại khó khăn
  async timKiemLoaiKhoKhan(tuKhoa: string) {

    await expect(this.timKiemInput).toBeVisible();
    await this.timKiemInput.fill(tuKhoa);
  }
}
