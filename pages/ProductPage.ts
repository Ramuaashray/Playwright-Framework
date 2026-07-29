import { prodcutPageLocators } from "../locators/ProductPageLocators";
import { Page } from "@playwright/test";


export class ProductPage {
    constructor(private page: Page) { }

    async logout() {
        await this.page.locator(prodcutPageLocators.settingIcon).click();
        await this.page.waitForTimeout(500);
        await this.page.locator(prodcutPageLocators.logoutButton).click();
    }
    async openAbountpage() {
        await this.page.locator(prodcutPageLocators.settingIcon).click();
        await this.page.locator(prodcutPageLocators.aboutLink).click();

    }
    async validateAllproductDisplayed() {
        const names = await this.page.locator(prodcutPageLocators.productName).allTextContents();
        const descriptions = await this.page.locator(prodcutPageLocators.productDescription).allTextContents();
        const prices = await this.page.locator(prodcutPageLocators.productPrice).allTextContents();
        const buttonCount = await this.page.locator(prodcutPageLocators.addTocartButtons).count();
        if (names.length === 0)
            throw new Error("No product found")
        if (names.length !== descriptions.length || names.length !== prices.length || names.length !== buttonCount)
            throw new Error("mismatch in between the product details")
    }
    async addToCartFristProduct() {
        await this.page.locator(prodcutPageLocators.addTocartButtons).first().click();
    }
    async addToCartAllProducts() {
        const buttons = this.page.locator(prodcutPageLocators.addTocartButtons);
        const count = await buttons.count();

        for (let i = 0; i < count; i++) {
            await buttons.nth(i).click();
        }
    }
    async addspecificProductsToCart(productName: string[]) {
        const addProducts = this.page.locator(prodcutPageLocators.productName);
        const count = await addProducts.count();

        for (let i = 0; i < count; i++) {
            const name = await addProducts.nth(i).textContent();
            if (name && productName.includes(name.trim())) {
                await this.page.locator(prodcutPageLocators.addTocartButtons).nth(i).click();
            }
        }
    }
    async filterByAtoZ() {
        await this.page.selectOption(prodcutPageLocators.filterDropdwon, "az");
    }
    async filterByZtoA() {
        await this.page.selectOption(prodcutPageLocators.filterDropdwon, "za");
    }
    async filterByPriceLowToHigh() {
        await this.page.selectOption(prodcutPageLocators.filterDropdwon, "lohi");
    }
    async filterByPriceHightToLow() {
        await this.page.selectOption(prodcutPageLocators.filterDropdwon, "hilo");
    }
    async getProductnames() {
        return await this.page.locator(prodcutPageLocators.productName).allTextContents();

    }
    async getPrices() {
        const priecs = await this.page.locator(prodcutPageLocators.productPrice).allTextContents();
        return priecs.map(price => parseFloat(price.replace('$', '')));
    }
    async clickCartPagelink() {
        await this.page.locator(prodcutPageLocators.cartLinkbutton).click();
    }
    async getFristproductdetails() {
        const name = await this.page.locator(prodcutPageLocators.productName).first().textContent();
        const description = await this.page.locator(prodcutPageLocators.productDescription).first().textContent();
        const price = await this.page.locator(prodcutPageLocators.productPrice).first().textContent();
        return{
            name: name?.trim(),
            description: description?.trim(),
            price: price?.trim()
        }


    }
    async getAllproductsdetaisl() {
        const Allnames = await this.page.locator(prodcutPageLocators.productName).allTextContents();
        const Alldescriptions = await this.page.locator(prodcutPageLocators.productDescription).allTextContents();
        const Allprices = await this.page.locator(prodcutPageLocators.productPrice).allTextContents();
        //array of object [{name,description,price},{},{}]
        const allProducts = Allnames.map((__, i) => (
            {
                name: Allnames[i].trim(),
                description: Alldescriptions[i].trim(),
                price: Allprices[i].trim()

            }))
        return allProducts;

    }
    async getSpecificproductdetails(productName: string[]) {
        const Allnames = await this.page.locator(prodcutPageLocators.productName).allTextContents();
        const Alldescriptions = await this.page.locator(prodcutPageLocators.productDescription).allTextContents();
        const Allprices = await this.page.locator(prodcutPageLocators.productPrice).allTextContents();
        //array of object [{name,description,price},{},{}]
        const allProducts = Allnames.map((__, i) => (
            {
                name: Allnames[i].trim(),
                description: Alldescriptions[i].trim(),
                price: Allprices[i].trim()

            }))
        return allProducts.filter(p => productName.includes(p.name));

    }


}