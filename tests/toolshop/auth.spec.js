const { test, expect } = require('@playwright/test');

test.use({ storageState: '.auth/user.json' });

test('A2 @smoke saved session opens account page without login', async ({ page }) => {
  await page.goto('/account');
  await expect(page).toHaveURL(/\/account/);
  await expect(page).not.toHaveURL(/\/auth\/login/);
});