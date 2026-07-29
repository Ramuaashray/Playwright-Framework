import{Page} from "@playwright/test";
import { cartPagelocators } from "../locators/CartPageLocators";

export class CartPage
{
    constructor(private page:Page){}

    async clickOnContinue()
    {
        await this.page.locator(cartPagelocators.continueShoppingbtn).click();
    }
    async getCartPageElements()
    {
        return{
            carTitle: this.page.locator(cartPagelocators.cartTitle),
            shoppingCart: this.page.locator(cartPagelocators.continueShoppingbtn),
            checkout: this.page.locator(cartPagelocators.checkoutbtn)
        }
    }
    async getProducts()
    {
                const Allnames = await this.page.locator(cartPagelocators.productName).allTextContents();
                const Alldescriptions = await this.page.locator(cartPagelocators.productDescription).allTextContents();
                const Allprices = await this.page.locator(cartPagelocators.productPrice).allTextContents();
                //array of object [{name,description,price},{},{}]
                const allCartProducts = Allnames.map((__, i) => (
                    {
                        name: Allnames[i].trim(),
                        description: Alldescriptions[i].trim(),
                        price: Allprices[i].trim()
                    }))
                return allCartProducts;
        
    }

    async removeFristProduct()
    {
        await this.page.locator(cartPagelocators.removebutton).first().click();
    }
    async clickCheckoutbutton()
    {
        await this.page.locator(cartPagelocators.checkoutbtn).click();
    }

}