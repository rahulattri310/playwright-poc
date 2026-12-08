const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');

test('A10 @regression empty product list shows empty state', async ({ page }) => {
  // Set the mock BEFORE opening the page
  await page.route('**/products?*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        current_page: 1,
        data: [],
        from: null,
        last_page: 1,
        per_page: 9,
        to: null,
        total: 0,
      }),
    });
  });

  const home = new HomePage(page);
  await home.goto();

  await expect(home.productNames).toHaveCount(0);
  console.log(await page.locator('body').innerText());
});