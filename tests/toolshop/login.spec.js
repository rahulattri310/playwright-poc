const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/LoginPage');
const { registerUser } = require('../../src/api/userApi');

test('A1 @smoke register via API, login via UI', async ({ page, request }) => {
  const user = await registerUser(request);

  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);

  await expect(page).toHaveURL(/\/account/);
});