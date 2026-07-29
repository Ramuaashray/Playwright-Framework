import { expect, test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import { loginPageLocators } from "../locators/LoginPageLocators";
import { prodcutPageLocators } from "../locators/ProductPageLocators";
import { productsTocart } from "../test.data/products";


test.describe("product page validition", () => {
    let logiPage: LoginPage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
    })
    test("Product page validation", async ({ page }) => {

        await productPage.logout();
        await expect(page.locator(loginPageLocators.loginButton)).toBeVisible();
    })
    test("validation about page and navigate back", async ({page}) =>
    {
        await productPage.openAbountpage();
        await expect(page.getByRole("link", {name:'Book a Demo'}).first()).toBeVisible();
        //await expect(page.locator(prodcutPageLocators.requestDemo)).toBeVisible();
        await page.goBack();
        await expect(page.locator(prodcutPageLocators.settingIcon)).toBeVisible();

    })
     test("validation product page", async ({page}) =>
    {

        await productPage.validateAllproductDisplayed();
        //await productPage.addToCartFristProduct();
        await productPage.addToCartAllProducts();
    
    })
     test("validation filter by A to Z ", async ({page}) =>
    {
        await productPage.filterByAtoZ();
        const names = await productPage.getProductnames();
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
    })
     test("validation filter by Z to A", async ({page}) =>
    {
           await productPage.filterByZtoA();
        const names = await productPage.getProductnames();
        const sorted = [...names].sort().reverse();
        await page.waitForTimeout(3000);
        expect(names).toEqual(sorted);
    })
     test("validation price low to high", async ({page}) =>
    {

        await productPage.filterByPriceLowToHigh();
        const prices = await productPage.getPrices();
        const sortedprices = [...prices].sort((a,b)=> a-b);
        expect(prices).toEqual(sortedprices);
    
    })
     test("validation price high to low", async ({page}) =>
    {

         await productPage.filterByPriceHightToLow();
        const prices = await productPage.getPrices();
        const sortedprices = [...prices].sort((a,b)=> b-a);
        expect(prices).toEqual(sortedprices);
    
    })
    



});
