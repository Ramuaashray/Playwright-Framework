import { loginPageLocators } from "../locators/LoginPageLocators";
import { Page } from "@playwright/test"

export class LoginPage {
    constructor(private page: Page) { }

    async login(username: string, password: string) {
        await this.page.locator(loginPageLocators.usernameInput).fill(username);
        await this.page.locator(loginPageLocators.passwordInput).fill(password);
        await this.page.click(loginPageLocators.loginButton);

    }

}