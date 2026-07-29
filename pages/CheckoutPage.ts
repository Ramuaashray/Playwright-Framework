import { checkoutPageLocators } from "../locators/CheckoutPageLocators";
import { checkoutData} from "../test.data/checkoutData";
import {Page} from "@playwright/test"

export class CheckoutPage
{
    constructor(private page:Page){}

    async getCheckoutElements()
    {
        return{
            pageInfo: this.page.locator(checkoutPageLocators.pageInfo),
            cancel: this.page.locator(checkoutPageLocators.cancelbutton),
            continue: this.page.locator(checkoutPageLocators.continuebutton)
        }

    }
    async fillCheckoutDetails(fristname:string,lastname:string,postalcode:string)
    {
        await this.page.fill(checkoutPageLocators.fristnameInput,fristname );
        await this.page.fill(checkoutPageLocators.lastnameInput, lastname);
        await this.page.fill(checkoutPageLocators.postalcodeInput, postalcode);

    }
    async clickCancel()
    {
        await this.page.locator(checkoutPageLocators.cancelbutton).click();
    }
    async clickonContinue()
    {
        await this.page.locator(checkoutPageLocators.continuebutton).click();
    }
    async getErrorMsg()
    {
        return this.page.locator(checkoutPageLocators.errormsg).textContent();

    }
}