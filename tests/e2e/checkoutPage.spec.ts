import { BASE_URL, USERNAME, PASSWORD } from "../../utils/envConfig";
import {checkoutData} from "../../test.data/checkoutData"
import { checkoutPageLocators } from "../../locators/CheckoutPageLocators";
import {test, expect} from "../../fixtures/auth-fixture";

test.describe("Checkout  page validition", () => {

    test.beforeEach(async ({ page,productPage }) => {
     
        await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL);
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        //await cartPage.clickCheckoutbutton();
    })

    test("Validation Checkout Page UI Elements", async ({page,cartPage,checkoutPage})=>
    {
        await cartPage.clickCheckoutbutton();
        await expect(page).toHaveURL(/checkout-step-one\.html/);
        const elments = await checkoutPage.getCheckoutElements();
        await expect(elments.pageInfo).toBeVisible();
        await expect(elments.cancel).toBeVisible();
        await expect(elments.continue).toBeVisible();

    })
    test("Validation cancel button functionality", async ({page,cartPage, checkoutPage})=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.clickCancel();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");


    })
    test("Validation Countinue button", async ({page, cartPage, checkoutPage })=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname,checkoutData.lastname,checkoutData.postalcode);
        await checkoutPage.clickonContinue();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
    })
    test("Validate error when clicking continue button error msg with no data", async({page,cartPage, checkoutPage})=>
    {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.clickonContinue();
        const error = await checkoutPage.getErrorMsg();
        await expect(error?.trim()).toBe("Error: First Name is required");

    })

    test("requires a last name", async ({ cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname, "", checkoutData.postalcode);
        await checkoutPage.clickonContinue();
        await expect(await checkoutPage.getErrorMsg()).toBe("Error: Last Name is required");
    });

    test("requires a postal code", async ({ cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails(checkoutData.fristname, checkoutData.lastname, "");
        await checkoutPage.clickonContinue();
        await expect(await checkoutPage.getErrorMsg()).toBe("Error: Postal Code is required");
    });

    test("rejects whitespace-only checkout details", async ({ cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutbutton();
        await checkoutPage.fillCheckoutDetails("   ", "   ", "   ");
        await checkoutPage.clickonContinue();
        await expect(await checkoutPage.getErrorMsg()).toBe("Error: First Name is required");
    });

    test("does not overflow with long checkout values", async ({ page, cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutbutton();
        const longValue = "a".repeat(256);
        await checkoutPage.fillCheckoutDetails(longValue, longValue, longValue);
        await expect(page.locator(checkoutPageLocators.fristnameInput)).toHaveValue(longValue);
        await expect(page.locator(checkoutPageLocators.lastnameInput)).toHaveValue(longValue);
        await expect(page.locator(checkoutPageLocators.postalcodeInput)).toHaveValue(longValue);
    });


}

)