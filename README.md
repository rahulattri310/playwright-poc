# Playwright POC: Automation Framework

Playwright test automation for the engineer assignment. Language: JavaScript (Node.js).

## Status

| Module | Site | Status |
|---|---|---|
| A | Practice Software Testing (Toolshop) | Complete (A1 to A10) |
| B | Conduit | Not started |
| C | Sauce Demo | Not started |
| D | Restful-Booker (API) | Not started |
| E | The Internet | Not started |

## Setup

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` and fill in the values.

## How to run

```bash
# Everything
npx playwright test

# One module
npx playwright test tests/toolshop

# One browser
npx playwright test --project=chromium

# By tag
npx playwright test --grep @smoke
npx playwright test --grep @regression

# Headed / debug
npx playwright test --headed
npx playwright test --debug

# Open the last report
npx playwright show-report
```

## Structure

```
src/
  api/      API helpers (registerUser)
  pages/    Page objects (Login, Home, Cart, Checkout)
  utils/    Test data factory
tests/
  toolshop/ Module A tests
.github/workflows/  CI pipeline
```

## Module A scenarios

| # | Scenario | File |
|---|---|---|
| A1 | Register via API, log in via UI | login.spec.js |
| A2 | Log in once, reuse session (storageState) | auth.setup.js, auth.spec.js |
| A3 | Search and filter | catalog.spec.js |
| A4 | Sort by name and price | catalog.spec.js |
| A5 | Multiple products, quantities, totals | cart.spec.js |
| A6 | Full checkout and confirmation | checkout.spec.js |
| A7 | Checkout with missing data is blocked | checkout.spec.js |
| A8 | Parameterized login | login.spec.js |
| A9 | API test: products | products.api.spec.js |
| A10 | Mock products API (empty list) | mock.spec.js |

## Design notes

- Every test creates its own data (users are registered through the API), so tests are independent.
- Locators live in page objects, not in test files.
- No fixed waits. Tests rely on auto-waiting, web-first assertions and `expect.poll`.
- Credentials come from `.env`, never from the code.

## AI usage

I used Claude (an AI assistant) to help with test design, debugging failed tests and drafting code. I ran every test myself, read the error output and can explain each file.

## Assumptions

- The test sites are public demos and can be slow or reset.
- The project uses JavaScript instead of TypeScript (pending confirmation from my lead).