import { loginPageLocators } from "../locators/LoginPageLocators";
import { Page } from "@playwright/test"

export class LoginPage {
    constructor(private page: Page) { }

    async login(username: string, password: string) {
        await this.page.fill(loginPageLocators.usernameInput, username);
        await this.page.fill(loginPageLocators.passwordInput, password);
        await this.page.click(loginPageLocators.loginButton);

    }

}