import { BASE_URL, USERNAME, PASSWORD } from "../../utils/envConfig";
import {checkoutData} from "../../test.data/checkoutData"
import { productsTocart } from "../../test.data/products";
import {test, expect} from "../../fixtures/auth-fixture";


test.describe("Checkout Overview page validition", () => {

    test.beforeEach(async ({ page,productPage,cartPage,checkoutPage,checkoutOverviewPage,finalPage }) => {
        
        await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL);
        //await productPage.addToCartFristProduct();
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();
        await checkoutOverviewPage.clickonFinish();
     
    })
    test("Validation final page ui and url", async ({page,finalPage})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        const elments =await finalPage.getFinalPageElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.successMsg).toBeVisible();
        await expect(elments.backHomebtn).toBeVisible();
    })
    test("Validation final sucess msg", async({page,finalPage})=>{
        const message = await finalPage.getSuccessMsg();
        console.log(message);
        expect(message).toEqual("Thank you for your order!");
    })
    test("Validation click on back home button functionality", async({page,productPage, finalPage})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        await finalPage.clickOnBackHomeBtn();
        await productPage.validateAllproductDisplayed();
        await expect(page).toHaveURL(BASE_URL);
    })

    test("keeps the order confirmation after refresh", async ({ page, finalPage }) => {
        await page.reload();
        await expect(page).toHaveURL(/checkout-complete\.html/);
        await expect((await finalPage.getSuccessMsg())).toBe("Thank you for your order!");
    });
        

    })
    