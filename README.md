# AutomationTest

Playwright end-to-end tests for the SauceDemo web application.

## Prerequisites

- Node.js and npm installed
- Dependencies installed with `npm install`
- A local `.env` file containing the test configuration

Example `.env` values:

```env
BASE_URL=https://www.saucedemo.com/inventory.html
LOGIN_URL=https://www.saucedemo.com/
USERNAME=standard_user
PASSWORD=secret_sauce
```

Do not commit real credentials or other secrets to source control.

## Install Dependencies

From the `AutomationTest` directory:

```powershell
npm install
```

## Run Tests

List all discovered tests:

```powershell
npx.cmd playwright test --list
```

Run all tests:

```powershell
npx.cmd playwright test
```

Run the UI E2E tests:

```powershell
npx.cmd playwright test tests/e2e
```

Run a specific spec:

```powershell
npx.cmd playwright test tests/e2e/login.spec.ts
```

Run tests in one browser project:

```powershell
npx.cmd playwright test tests/e2e --project=chromium
```

Run with the Playwright UI:

```powershell
npx.cmd playwright test --ui
```

## Test Structure

- `tests/e2e/` - UI end-to-end specifications
- `fixtures/` - authentication setup and shared page fixtures
- `pages/` - page object classes
- `locators/` - selectors used by page objects and tests
- `utils/` - environment configuration
- `playwright/` - saved authentication state
- `playwright.config.ts` - Playwright configuration

The browser projects use `playwright/.auth/user.json`, which is created by the `setup` project before authenticated tests run. Login tests use a clean browser state.

## Reports

The Playwright HTML report is generated in `playwright-report`:

```powershell
npx.cmd playwright show-report
```

Remove previous Playwright and Allure output:

```powershell
Remove-Item .\playwright-report, .\test-results, .\allure-report, .\allure-results -Recurse -Force -ErrorAction SilentlyContinue
```

Generate an Allure report after test results have been collected:

```powershell
npx.cmd --yes allure-commandline generate allure-results -o allure-report --clean
```

Open the Allure report:

```powershell
npx.cmd --yes allure-commandline open allure-report
```

Check the Allure CLI version:

```powershell
npx.cmd --yes allure-commandline --version
```
