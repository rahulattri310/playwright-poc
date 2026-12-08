const { test, expect } = require('@playwright/test');
const { CartPage } = require('../../src/pages/CartPage');

test('A5 @smoke add product to cart', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.openProduct('Combination Pliers');
  await cart.addCurrentProduct();

  await expect(cart.cartQuantity).toHaveText('1');
});

test('A5 @regression multiple products, change quantity, verify total', async ({ page }) => {
  const cart = new CartPage(page);

  await cart.openProduct('Combination Pliers');
  await cart.addCurrentProduct();
  await cart.openProduct('Bolt Cutters');
  await cart.addCurrentProduct();

  await cart.openCart();
  await expect(cart.itemRows).toHaveCount(2);

  await cart.quantityInputs.first().fill('2');
  await cart.quantityInputs.first().blur();

  await expect.poll(async () => {
    const lines = await cart.lineTotals();
    const total = await cart.grandTotal();
    const sum = lines.reduce((a, b) => a + b, 0);
    return Math.abs(sum - total) < 0.01;
  }).toBe(true);
});