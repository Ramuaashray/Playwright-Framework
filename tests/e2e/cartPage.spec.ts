import {test, expect} from "../../fixtures/auth-fixture";
import { BASE_URL, USERNAME, PASSWORD } from "../../utils/envConfig";
import { prodcutPageLocators } from "../../locators/ProductPageLocators";
import { cartPagelocators } from "../../locators/CartPageLocators";
import { productsTocart } from "../../test.data/products";

test.describe("Cart page validition", () => {

    test.beforeEach(async ({page}) => {
        await page.goto(BASE_URL);
    })

    test("Validate cart page and UI Elements", async ({page,productPage,cartPage})=> 
    {
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
        const ui = await cartPage.getCartPageElements();
        await expect((ui).carTitle).toBeVisible();
        await expect((ui).checkout).toBeVisible();
        await expect((ui).shoppingCart).toBeVisible();


    })
    test("Validate continue shopping functionality", async ({page,productPage, cartPage})=> 
    {
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        await cartPage.clickOnContinue();
        await expect(page).toHaveURL(BASE_URL);
        await expect(page.locator(prodcutPageLocators.removebtnproductPage)).toBeVisible();
        
    })
    test("Validate frist product in cart page", async ({productPage,cartPage})=> 
    {
        const fristproduct = await productPage.getFristproductdetails();
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts[0]).toEqual(fristproduct);
    
        
    })
    test("Validate all products added in cart page", async ({productPage,cartPage})=> 
    {
        const allProductsDetails =await productPage.getAllproductsdetaisl();
        await productPage.addToCartAllProducts();
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts).toEqual(allProductsDetails);

        
    })
    test("Validate specific products in cart page", async ({productPage,cartPage})=> 
    {
        const sepecificProductdetails= await productPage.getSpecificproductdetails(productsTocart);
        await productPage.addspecificProductsToCart(productsTocart);
        await productPage.clickCartPagelink();
        const cartproducts =await cartPage.getProducts();
        await expect(cartproducts).toEqual(sepecificProductdetails)

        
    })
    test("Validate remove product functionality", async ({productPage,cartPage})=> 
    {
        await productPage.addToCartAllProducts();
        await productPage.clickCartPagelink();
        const intialProducts = await cartPage.getProducts();
        expect(intialProducts.length).toBeGreaterThan(0);
        await cartPage.removeFristProduct();
        const updatedproducts = await cartPage.getProducts();
        expect(updatedproducts.length).toBe(intialProducts.length-1)    
    })

    test("removes the only item and clears the cart badge", async ({page, productPage, cartPage}) => {
        await productPage.addToCartFristProduct();
        await productPage.clickCartPagelink();
        await cartPage.removeFristProduct();
        await expect(page.locator(cartPagelocators.cartItem)).toHaveCount(0);
        await expect(page.locator(cartPagelocators.cartBadge)).toHaveCount(0);
    })

    test("shows an empty cart without product rows", async ({page, productPage, cartPage}) => {
        await productPage.clickCartPagelink();
        await expect(page).toHaveURL(/cart\.html/);
        await expect(page.locator(cartPagelocators.cartItem)).toHaveCount(0);
        await expect(page.locator(cartPagelocators.checkoutbtn)).toBeVisible();
        await expect(page.locator(cartPagelocators.continueShoppingbtn)).toBeVisible();
    })

    test("requires checkout details from an empty cart checkout page", async ({page, productPage, cartPage}) => {
        await productPage.clickCartPagelink();
        await cartPage.clickCheckoutbutton();
        await expect(page).toHaveURL(/checkout-step-one\.html/);
        await page.locator(cartPagelocators.checkoutContinueButton).click();
        await expect(page.locator(cartPagelocators.errorMessage)).toHaveText("Error: First Name is required");
    })


})