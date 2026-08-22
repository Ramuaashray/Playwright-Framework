import { BASE_URL, USERNAME, PASSWORD } from "../../utils/envConfig";
import {test, expect} from "../../fixtures/auth-fixture";
import { productsTocart } from "../../test.data/products";
import {checkoutData} from "../../test.data/checkoutData"



test.describe("Checkout Overview page validition", () => {


    test.beforeEach(async ({ page ,productPage,cartPage,checkoutPage,checkoutOverviewPage}) => {
      
        await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL);
        //await productPage.addToCartFristProduct();
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();  
    })
    test("Validation checkout overview page ui and url", async ({page,checkoutOverviewPage})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
        const elments =await checkoutOverviewPage.getCheckoutOverviewElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.cancelbutton).toBeVisible();
        await expect(elments.finishbutton).toBeVisible();
    })
    test("Validate cancel button functionality", async({page,checkoutOverviewPage,productPage})=>{
        await checkoutOverviewPage.clieckonCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await productPage.validateAllproductDisplayed();
    })
    test("Validate iteam total calculations", async({page,checkoutOverviewPage})=>{
        const overviewProduct=await checkoutOverviewPage.getOverviewProducts();
        const caluculations = overviewProduct.reduce((sum, {price}) => sum + parseFloat(price.replace("$","" )), 0);
        const UIiteamTotal = await checkoutOverviewPage.getIteamTotal();
        console.log(`Each Itam Calculated Total: ${caluculations}, PageTotal:${UIiteamTotal}`);
        await expect(caluculations).toBe(UIiteamTotal);

    })
    test("Validation finalTotal and (itam total +tax)", async({page,checkoutOverviewPage})=>{
        const itamTotal = await checkoutOverviewPage.getIteamTotal();
        const tax = await checkoutOverviewPage.getTax();
        const finalTotal = await checkoutOverviewPage.getTotal();
        const expectedFinaltotal = itamTotal+tax;
        expect(finalTotal).toBeCloseTo(expectedFinaltotal, 2);

    })

})