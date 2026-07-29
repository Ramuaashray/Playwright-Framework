import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage"
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";


test('Login to saucedemo  application with valid credentails test', async ({ page }) => {
    const loginpage = new LoginPage(page);
    await page.goto(BASE_URL);
    await loginpage.login(USERNAME, PASSWORD);
    const applogo = await page.locator(".app_logo").textContent();
    console.log(applogo);
});


