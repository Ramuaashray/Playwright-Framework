import { finalPageLocators } from "../locators/FinalPageLocators";
import { Page } from "@playwright/test";

export class FinalPage{

    constructor(private page:Page){}

    async getFinalPageElements(){
        return{
            pageInfo: this.page.locator(finalPageLocators.pageInfo),
            successMsg: this.page.locator(finalPageLocators.successMsg),
            backHomebtn: this.page.locator(finalPageLocators.backHomebtn)
        }

    }
    async getSuccessMsg(){
        const text = this.page.locator(finalPageLocators.successMsg).innerText();
        return text;
    }
    async clickOnBackHomeBtn(){
        await this.page.locator(finalPageLocators.backHomebtn).click();

    }

    
}