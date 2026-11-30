
import { test, expect } from '@playwright/test';

test('TC08-05: Handle new tab', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Chuẩn bị lắng nghe sự kiện
  const popupPromise = page.waitForEvent('popup');

  // Thao tác mở cửa sổ mới
  await page.getByRole('link', {
    name: 'Click Here'
  }).click();

  // Lấy đối tượng trang mới
  const popup = await popupPromise;

  // Kiểm tra nội dung trang mới
  await expect(
    popup.getByRole('heading', { name: 'New Window' })
  ).toBeVisible();
  await page.waitForTimeout(5000)
  // Đóng trang mới
  await popup.close();

});
