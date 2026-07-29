import { expect, test } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import { prodcutPageLocators } from "../locators/ProductPageLocators";
import { productsTocart } from "../test.data/products";
import {CartPage} from "../pages/CartPage"


test.describe("Cart page validition", () => {
    let logiPage: LoginPage;
    let productPage: ProductPage;
    let cartPage : CartPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        expect(page).toHaveURL(BASE_URL);
    })

    test("Validate cart page and UI Elements", async ({page})=> 
    {
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
        const ui = await cartPage.getCartPageElements();
        await expect((await ui).carTitle).toBeVisible();
        await expect((await ui).checkout).toBeVisible();
        await expect((await ui).shoppingCart).toBeVisible();


    })
    test("Validate continue shopping functionality", async ({page})=> 
    {
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        await cartPage.clickOnContinue();
        await expect(page).toHaveURL(BASE_URL);
        await expect(page.locator(prodcutPageLocators.removebtnproductPage)).toBeVisible();
        
    })
    test("Validate frist product in cart page", async ({page})=> 
    {
        const fristproduct = await productPage.getFristproductdetails();
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts[0]).toEqual(fristproduct);
    
        
    })
    test("Validate all products added in cart page", async ({page})=> 
    {
        const allProductsDetails =await productPage.getAllproductsdetaisl();
        await productPage.addToCartAllProducts();
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts).toEqual(allProductsDetails);

        
    })
    test("Validate specific products in cart page", async ({page})=> 
    {
        const sepecificProductdetails= await productPage.getSpecificproductdetails(productsTocart);
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts).toEqual(sepecificProductdetails)

        
    })
    test("Validate remove product functionality", async ({page})=> 
    {
        await productPage.addToCartAllProducts();
        await productPage.clickCartPagelink();
        const intialProducts = await cartPage.getProducts();
        expect(intialProducts.length).toBeGreaterThan(0);
        await cartPage.removeFristProduct();
        const updatedproducts = await cartPage.getProducts();
        expect(updatedproducts.length).toBe(intialProducts.length-1)    
    })





})