import { BASE_URL, LOGIN_URL, USERNAME, PASSWORD } from "../../utils/envConfig";
import { loginPageLocators } from "../../locators/LoginPageLocators";
import { prodcutPageLocators } from "../../locators/ProductPageLocators";
import {test, expect} from "../../fixtures/auth-fixture";


test.describe("product page validition", () => {
 
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
        //await loginPage.login(USERNAME, PASSWORD);
    })
    test("logout blocks access to the inventory page", async ({ page,productPage}) => {

        await productPage.logout();
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
        await page.goto(BASE_URL);
        await expect(page).toHaveURL(LOGIN_URL);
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
        const names = await productPage.getProductnames();
        const prices = await productPage.getPrices();
        await expect(page.locator(prodcutPageLocators.productName)).toHaveCount(names.length);
        expect(names.every(name => name.trim().length > 0)).toBeTruthy();
        expect(prices.every(price => Number.isFinite(price) && price >= 0)).toBeTruthy();
        await expect(page.locator(prodcutPageLocators.addTocartButtons)).toHaveCount(names.length);
        await productPage.addToCartAllProducts();
        await expect(page.locator(prodcutPageLocators.removebtnproductPage)).toHaveCount(names.length);
        await expect(page.locator(prodcutPageLocators.cartBadge)).toHaveText(String(names.length));
    
    })
    test("updates the product button and cart badge when adding one item", async ({page, productPage}) => {
        await productPage.addToCartFristProduct();
        await expect(page.locator(prodcutPageLocators.removebtnproductPage)).toHaveCount(1);
        await expect(page.locator(prodcutPageLocators.cartBadge)).toHaveText("1");
    })
    test("removes an item from the product page after adding it", async ({page, productPage}) => {
        await productPage.addToCartFristProduct();
        await page.locator(prodcutPageLocators.removebtnproductPage).first().click();
        await expect(page.locator(prodcutPageLocators.addTocartButtons)).toHaveCount(6);
        await expect(page.locator(prodcutPageLocators.cartBadge)).toHaveCount(0);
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
