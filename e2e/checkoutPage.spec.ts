import { expect, test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import {CartPage} from "../pages/CartPage"
import {CheckoutPage} from "../pages/CheckoutPage"
import {checkoutData} from "../test.data/checkoutData"

test.describe("Checkout  page validition", () => {
    let logiPage: LoginPage;
    let productPage: ProductPage;
    let cartPage : CartPage;
    let checkoutPage : CheckoutPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        expect(page).toHaveURL(BASE_URL);
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        //await cartPage.clickCheckoutbutton();
    })

    test("Validation Checkout Page UI Elements", async ({page})=>
    {
        await cartPage.clickCheckoutbutton();
        expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
        const elments = await checkoutPage.getCheckoutElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.cancel).toBeVisible();
        await expect(elments.continue).toBeVisible();

    })
    test("Validation cancel button functionality", async ({page})=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");


    })
    test("Validation Countinue button", async ({page})=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
    })
    test("Validate error when clicking continue button error msg with no data", async({page})=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.clickonContinue();
        const error = await checkoutPage.getErrorMsg();
        await expect(error?.trim()).toBe("Error: First Name is required");

    })


}

)