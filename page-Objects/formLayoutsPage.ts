import { Page } from "@playwright/test";

//need to export your Page class to allow other classes to use it
export class formLayoutsPage{

    readonly page: Page


    //constructer expects a page parameter to be passed inside class file
    constructor(page: Page){
        this.page = page

    }

    /**
     * This method will fill out the Using the Grif Form with User Details
     * @param email Valid email address 
     * @param password Valid Password
     * @param optionText Select which option to enter 
     */
    async submitUsingTheGridFormWithCredentialsAndSelectOption(email: string, password: string, optionText: string){
        const usingGridForm = this.page.locator('nb-card', {hasText:"Using the Grid"})
        await usingGridForm.getByRole('textbox', {name:"Email"}).fill(email)
        await usingGridForm.getByRole('textbox', {name:"Password"}).fill(password)
        await usingGridForm.getByRole('radio', {name: optionText}).check({force:true})
        await usingGridForm.getByRole('button').click()
    }

    /**
     * This method will fill out the Inline Form with user details
     * @param name First and Last Name
     * @param email Valid Email Address
     * @param rememberMe true or false 
     */
        async submitInlineFormWithCredentialsAndCheckBox(name: string, email: string, rememberMe: boolean){
        const inlineForm = this.page.locator('nb-card', {hasText:"Inline form"})
        await inlineForm.getByRole('textbox', {name:"Jane Doe"}).fill(name)
        await inlineForm.getByRole('textbox', {name:"Email"}).fill(email)
        //conditional statement for rememeberMe Checkbox
        if(rememberMe){
            await inlineForm.getByRole('checkbox').check({force: true})
        }
        await inlineForm.getByRole('button').click()
}

/**
 * This method will fill out the Baisc Form with user details
 * @param email Valid Email Address
 * @param password Valid Password
 * @param checkMeOut true or false
 */
    async submitBasicFormWithCredentialsAndCheckMeOutCheckbox(email: string, password: string, checkMeOut: boolean){
        const basicForm = this.page.locator('nb-card', {hasText:"Basic form"})
        await basicForm.getByRole('textbox', {name:"Email address"}).fill(email)
        await basicForm.getByRole('textbox', {name:"Password"}).fill(password)
        if(checkMeOut){
            await basicForm.getByRole('checkbox').check({force: true})
        }
        await basicForm.getByRole('button').click()

    }

}


