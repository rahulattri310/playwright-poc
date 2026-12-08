const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');
const { LoginPage } = require('../../src/pages/LoginPage');
const { registerUser } = require('../../src/api/userApi');

setup('create user, log in and save session', async ({ page, request }) => {
  const user = await registerUser(request);

  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);
  await expect(page).toHaveURL(/\/account/);

  fs.mkdirSync('.auth', { recursive: true });
  await page.context().storageState({ path: '.auth/user.json' });
});