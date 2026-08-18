import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { loginPageLocators } from "../locators/LoginPageLocators";
import { prodcutPageLocators } from "../locators/ProductPageLocators";
import {test, expect} from "../fixtures/auth-fixture";


test.describe("product page validition", () => {
 
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
    })
    test("Product page validation", async ({ page,productPage}) => {

        await productPage.logout();
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
    })
    test("validation about page and navigate back", async ({page,productPage}) =>
    {
        await productPage.openAbountpage();
        await expect(page.getByRole("link", {name:'Book a Demo'}).first()).toBeVisible();
        //await expect(page.locator(prodcutPageLocators.requestDemo)).toBeVisible();
        await page.goBack();
        await expect(page.locator(prodcutPageLocators.settingIcon)).toBeVisible();

    })
     test("validation product page", async ({page,productPage}) =>
    {

        await productPage.validateAllproductDisplayed();
        //await productPage.addToCartFristProduct();
        await productPage.addToCartAllProducts();
    
    })
     test("validation filter by A to Z ", async ({page,productPage}) =>
    {
        await productPage.filterByAtoZ();
        const names = await productPage.getProductnames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
    })
     test("validation filter by Z to A", async ({page,productPage}) =>
    {
           await productPage.filterByZtoA();
        const names = await productPage.getProductnames();
        const sorted = [...names].sort().reverse();
        await page.waitForTimeout(3000);
        expect(names).toEqual(sorted);
    })
     test("validation price low to high", async ({page,productPage}) =>
    {

        await productPage.filterByPriceLowToHigh();
        const prices = await productPage.getPrices();
        const sortedprices = [...prices].sort((a,b)=> a-b);
        expect(prices).toEqual(sortedprices);
    
    })
     test("validation price high to low", async ({page,productPage}) =>
    {

         await productPage.filterByPriceHightToLow();
        const prices = await productPage.getPrices();
        const sortedprices = [...prices].sort((a,b)=> b-a);
        expect(prices).toEqual(sortedprices);
    
    })
    

});
