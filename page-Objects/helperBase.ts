import { Page } from "@playwright/test";

//need to export your Page class to allow other classes to use it
export class helperBase{

    readonly page: Page


    //constructer expects a page parameter to be passed inside class file
    constructor(page: Page){
        this.page = page

    }

    async waitForNumberOfSeconds(timeInSeconds: number){
        await this.page.waitForTimeout(timeInSeconds * 1000)
    }

}