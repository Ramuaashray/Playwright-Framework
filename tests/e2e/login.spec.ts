import { expect, test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage"
import { loginPageLocators } from "../../locators/LoginPageLocators";
import { LOGIN_URL, USERNAME, PASSWORD } from "../../utils/envConfig";

const loginError = (page: import("@playwright/test").Page) => page.locator(loginPageLocators.errorMessage);

test('Login with valid credentials', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await page.goto(LOGIN_URL);
    await loginpage.login(USERNAME, PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator(loginPageLocators.appLogo)).toHaveText("Swag Labs");
    await expect(page.locator(loginPageLocators.inventoryList)).toBeVisible();
});

test.describe("Login negative validation", () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test.beforeEach(async ({ page }) => {
        await page.goto(LOGIN_URL);
    });

    test("rejects an invalid username", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login("invalid_user", PASSWORD);
        await expect(loginError(page)).toHaveText("Epic sadface: Username and password do not match any user in this service");
    });

    test("rejects an invalid password", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login(USERNAME, "invalid_password");
        await expect(loginError(page)).toHaveText("Epic sadface: Username and password do not match any user in this service");
    });

    test("requires a username", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login("", PASSWORD);
        await expect(loginError(page)).toHaveText("Epic sadface: Username is required");
    });

    test("requires a password", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login(USERNAME, "");
        await expect(loginError(page)).toHaveText("Epic sadface: Password is required");
    });

    test("rejects blank credentials", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login("", "");
        await expect(loginError(page)).toHaveText("Epic sadface: Username is required");
    });

    test("rejects the locked-out user", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login("locked_out_user", PASSWORD);
        await expect(loginError(page)).toHaveText("Epic sadface: Sorry, this user has been locked out.");
    });

    test("does not authenticate whitespace-only credentials", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login("   ", "   ");
        await expect(loginError(page)).toBeVisible();
        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test("redirects unauthenticated inventory access to login", async ({ page }) => {
        await page.goto(`${LOGIN_URL.replace(/\/$/, "")}/inventory.html`);
        await expect(page).toHaveURL(LOGIN_URL);
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
    });

    test("redirects unauthenticated cart access to login", async ({ page }) => {
        await page.goto(`${LOGIN_URL.replace(/\/$/, "")}/cart.html`);
        await expect(page).toHaveURL(LOGIN_URL);
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
    });

    test("redirects unauthenticated checkout access to login", async ({ page }) => {
        await page.goto(`${LOGIN_URL.replace(/\/$/, "")}/checkout-step-one.html`);
        await expect(page).toHaveURL(LOGIN_URL);
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
    });
});


