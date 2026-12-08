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
const loginCases = [
  {
    name: 'wrong password',
    email: 'abc@example.com',
    password: 'WrongPass1!',
    messages: ['Invalid email or password'],
  },
  {
    name: 'empty fields',
    email: '',
    password: '',
    messages: ['Email is required', 'Password is required'],
  },
  {
    name: 'invalid email format',
    email: 'abc',
    password: 'WrongPass1!',
    messages: ['Email format is invalid'],
  },
];

for (const c of loginCases) {
  test(`A8 @regression login: ${c.name}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(c.email, c.password);

    for (const message of c.messages) {
    await expect(login.errorMessage(message)).toBeVisible();
    }
    await expect(page).not.toHaveURL(/\/account/);
  });
}

test('A8 @regression login: valid user', async ({ page, request }) => {
  const user = await registerUser(request);

  const login = new LoginPage(page);
  await login.goto();
  await login.login(user.email, user.password);

  await expect(page).toHaveURL(/\/account/);
});