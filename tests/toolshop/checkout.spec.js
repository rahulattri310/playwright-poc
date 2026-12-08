const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');
const { CartPage } = require('../../src/pages/CartPage');
const { CheckoutPage } = require('../../src/pages/CheckoutPage');
const { registerUser } = require('../../src/api/userApi');

test('A6 @smoke full checkout shows confirmation', async ({ page, request }) => {
  const user = await registerUser(request);

  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
  await expect(page).toHaveURL(/\/account/);

  const cart = new CartPage(page);
  await cart.openProduct('Combination Pliers');
  await cart.addCurrentProduct();
  await cart.openCart();

  const checkout = new CheckoutPage(page);
  await checkout.proceed();
  await checkout.fillBilling(user.address);
  await checkout.payCashOnDelivery();

  await expect(checkout.paymentSuccess).toBeVisible();
  await checkout.finish.click();
  await expect(checkout.confirmation).toBeVisible();
});

test('A7 @regression checkout with missing billing data is blocked', async ({ page, request }) => {
  const user = await registerUser(request);

  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
  await expect(page).toHaveURL(/\/account/);

  const cart = new CartPage(page);
  await cart.openProduct('Combination Pliers');
  await cart.addCurrentProduct();
  await cart.openCart();

  const checkout = new CheckoutPage(page);
  await checkout.proceed();

  // Leave house number, city and state empty
  await checkout.fillBillingPartial(user.address);
  await expect(checkout.proceedButton).toBeDisabled();
});