const { test, expect } = require('@playwright/test');
const { CartPage } = require('../../src/pages/CartPage');

test('A5 @smoke add product to cart', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.openProduct('Combination Pliers');
  await cart.addCurrentProduct();

  await expect(cart.cartQuantity).toHaveText('1');
});