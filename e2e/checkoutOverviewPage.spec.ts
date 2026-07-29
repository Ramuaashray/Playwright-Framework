import { expect, test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import {CartPage} from "../pages/CartPage"
import {CheckoutPage} from "../pages/CheckoutPage"
import {checkoutData} from "../test.data/checkoutData"
import { productsTocart } from "../test.data/products";
import { CheckoutOverviewPage } from "../pages/CheckoutOverviewPage";


test.describe("Checkout Overview page validition", () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage : CartPage;
    let checkoutPage : CheckoutPage;
    let checkoutOverviewPage : CheckoutOverviewPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        checkoutOverviewPage = new CheckoutOverviewPage(page);


        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        expect(page).toHaveURL(BASE_URL);
        //await productPage.addToCartFristProduct();
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();  
    })
    test("Validation checkout overview page ui and url", async ({page})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
        const elments =await checkoutOverviewPage.getCheckoutOverviewElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.cancelbutton).toBeVisible();
        await expect(elments.finishbutton).toBeVisible();
    })
    test("Validate cancel button functionality", async({page})=>{
        await checkoutOverviewPage.clieckonCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPage.validateAllproductDisplayed();
    })
    test("Validate iteam total calculations", async({page})=>{
        const overviewProduct=await checkoutOverviewPage.getOverviewProducts();
        const caluculations = overviewProduct.reduce((sum, {price}) => sum + parseFloat(price.replace("$","" )), 0);
        const UIiteamTotal = await checkoutOverviewPage.getIteamTotal();
        console.log(`Each Itam Calculated Total: ${caluculations}, PageTotal:${UIiteamTotal}`);
        await expect(caluculations).toBe(UIiteamTotal);

    })
    test("Validation finalTotal and (itam total +tax)", async({page})=>{
        const itamTotal = await checkoutOverviewPage.getIteamTotal();
        const tax = await checkoutOverviewPage.getTax();
        const finalTotal = await checkoutOverviewPage.getTotal();
        const expectedFinaltotal = itamTotal+tax;
        expect(finalTotal).toBe(expectedFinaltotal);

    })



    


})