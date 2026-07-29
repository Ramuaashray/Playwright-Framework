import { expect, test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import {CartPage} from "../pages/CartPage"
import {CheckoutPage} from "../pages/CheckoutPage"
import {checkoutData} from "../test.data/checkoutData"
import { productsTocart } from "../test.data/products";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";
import { FinalPage } from "../pages/FinalPage";


test.describe("Checkout Overview page validition", () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage : CartPage;
    let checkoutPage : CheckoutPage;
    let checkoutOverviewPage : CheckoutOverviewPage;
    let finalPgae : FinalPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        checkoutOverviewPage = new CheckoutOverviewPage(page);
        finalPgae = new FinalPage(page);


        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        expect(page).toHaveURL(BASE_URL);
        //await productPage.addToCartFristProduct();
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();
        await checkoutOverviewPage.clickonFinish();
     
    })
    test("Validation final page ui and url", async ({page})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        const elments =await finalPgae.getFinalPageElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.successMsg).toBeVisible();
        await expect(elments.backHomebtn).toBeVisible();
    })
    test("Validation final sucess msg", async({page})=>{
        const message = await finalPgae.getSuccessMsg();
        console.log(message);
        expect(message).toEqual("Thank you for your order!");
    })
    test("Validation click on back home button functionality", async({page})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        await finalPgae.clickOnBackHomeBtn();
        await productPage.validateAllproductDisplayed();
    })
        

    })
    