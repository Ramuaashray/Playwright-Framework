import { checkoutOverviewLocators } from "../locators/CheckoutOverviewLocators";
import { Page } from "@playwright/test";

export class CheckoutOverviewPage {
    constructor(private page: Page) { }

    async getCheckoutOverviewElements() {
        return {
            pageInfo: this.page.locator(checkoutOverviewLocators.OverivewPageInfo),
            cancelbutton: this.page.locator(checkoutOverviewLocators.cancelbutton),
            finishbutton: this.page.locator(checkoutOverviewLocators.finishbutton)
        }
    }
    async getOverviewProducts() {
        const Allnames = await this.page.locator(checkoutOverviewLocators.productName).allTextContents();
        const Alldescriptions = await this.page.locator(checkoutOverviewLocators.productDescription).allTextContents();
        const Allprices = await this.page.locator(checkoutOverviewLocators.productPrice).allTextContents();
        //array of object [{name,description,price},{},{}]
        const allCartProducts = Allnames.map((__, i) => (
            {
                name: Allnames[i].trim(),
                description: Alldescriptions[i].trim(),
                price: Allprices[i].trim()
            }))
        return allCartProducts;
    }
    async getIteamTotal() {
        const text = await this.page.locator(checkoutOverviewLocators.iteamtotal).textContent();
        return parseFloat(text!.replace("Item total: $","").trim());

    }
    async getTax(){
        const text = await this.page.locator(checkoutOverviewLocators.tax).textContent();
        return parseFloat(text!.replace("Tax: $","").trim());

    }
    async getTotal(){
        const text = await this.page.locator(checkoutOverviewLocators.total).textContent();
        return parseFloat(text!.replace("Total: $","").trim());

    }
    async clieckonCancel(){
        await this.page.locator(checkoutOverviewLocators.cancelbutton).click();
    }
    async clickonFinish(){
        await this.page.locator(checkoutOverviewLocators.finishbutton).click();
    }

}