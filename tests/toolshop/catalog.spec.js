const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/HomePage');

test('A3 @smoke search shows matching products', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.search('pliers');

  await expect(home.searchHeading).toContainText('pliers');
  await expect(home.productNames.first()).toBeVisible();

  await expect.poll(async () => {
    const names = await home.productNames.allTextContents();
    return names.some((n) => /pliers/i.test(n));
  }).toBe(true);
});

test('A3 @regression filter by Pliers category', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.filterByCategory('Pliers');

  await expect.poll(async () => {
    const names = await home.productNames.allTextContents();
    const hasPliers = names.some((n) => /pliers/i.test(n));
    const hasHammer = names.some((n) => /hammer/i.test(n));
    return names.length > 0 && hasPliers && !hasHammer;
  }).toBe(true);
});

test('A4 @regression sort by name A-Z', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.sortBy('name,asc');

  await expect.poll(async () => {
    const names = (await home.productNames.allTextContents()).map((n) => n.trim());
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    return JSON.stringify(names) === JSON.stringify(sorted);
  }).toBe(true);
});

test('A4 @regression sort by price low to high', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.sortBy('price,asc');

  await expect.poll(async () => {
    const prices = (await home.productPrices.allTextContents())
      .map((p) => parseFloat(p.replace(/[^0-9.]/g, '')));
    const sorted = [...prices].sort((a, b) => a - b);
    return JSON.stringify(prices) === JSON.stringify(sorted);
  }).toBe(true);
});