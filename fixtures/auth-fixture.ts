import { test as base } from '@playwright/test';
import { ProductPage } from "../pages/ProductPage";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/CartPage"
import {CheckoutPage} from "../pages/CheckoutPage"
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { FinalPage } from "../pages/FinalPage";


type Fixtures = {
    loginPage: LoginPage;
    productPage: ProductPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    checkoutOverviewPage: CheckoutOverviewPage;
    finalPage: FinalPage;
};
export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        //await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
        //await expect(page).toHaveURL(BASE_URL);
        await use(loginPage);
    },
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page);
        await use(productPage);
    },
        cartPage: async ({ page }, use) => {
            const cartPage = new CartPage(page);
            await use(cartPage);
    },
    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);
        await use(checkoutPage);
    },
    checkoutOverviewPage: async ({ page }, use) => {
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await use(checkoutOverviewPage);
    },
    finalPage: async ({ page }, use) => {
        const finalPage = new FinalPage(page);
        await use(finalPage);
    }

    });

    export { expect } from "@playwright/test";
