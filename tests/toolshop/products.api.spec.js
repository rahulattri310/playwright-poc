const { test, expect } = require('@playwright/test');

const api = process.env.TOOLSHOP_API_URL;

test('A9 @api GET products: status, structure, pagination', async ({ request }) => {
  // Page 1
  const res1 = await request.get(`${api}/products?page=1`);
  expect(res1.status()).toBe(200);

  const page1 = await res1.json();
  expect(Array.isArray(page1.data)).toBe(true);
  expect(page1.current_page).toBe(1);
  expect(page1.data[0]).toHaveProperty('id');
  expect(page1.data[0]).toHaveProperty('name');
  expect(page1.data[0]).toHaveProperty('price');

  // Page 2 should give different products
  const res2 = await request.get(`${api}/products?page=2`);
  expect(res2.status()).toBe(200);

  const page2 = await res2.json();
  expect(page2.current_page).toBe(2);
  expect(page2.data[0].id).not.toBe(page1.data[0].id);
});