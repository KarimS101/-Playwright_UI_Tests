import { Page } from "@playwright/test";

//need to export your Page class to allow other classes to use it
export class NavigationPage{

    readonly page: Page


    //constructer expects a page parameter to be passed inside class file
    constructor(page: Page){
        this.page = page

    }

    //smart method to allow the selection of a menu regardless of the state of the menu - so if its not expanded - select expand and continue
    private async selectGroupMenuItem(groupItemTitle: string){
        const groupMenuItem = this.page.getByTitle(groupItemTitle)
        const expandedState = await groupMenuItem.getAttribute('aria-expanded')
        if(expandedState == "false"){
            await groupMenuItem.click()
        }

    }

    //method to navigate to Form Layouts page
    async formLayoutsPage(){
        await this.selectGroupMenuItem('Forms')
        await this.page.getByText('Form Layouts').click()

    }
        
    async datePickerPage(){
        await this.selectGroupMenuItem('Forms')
        await this.page.getByText('Datepicker').click()

    }

    async smartTablePage(){
        await this.selectGroupMenuItem('Tables & Data')
        await this.page.getByText('Smart Table').click()

    }

    async toastrPage(){
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Toastr').click()

    }

    async tooltipPage(){
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Tooltip').click()

    }

    async dialogPage(){
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Dialog').click()

    }

    async windowPage(){
        await this.selectGroupMenuItem('Modal & Overlays')
        await this.page.getByText('Window').click()

    }

    async extraCompotnentsPage(){
        await this.selectGroupMenuItem('Extra Components')
        await this.page.getByText('Calendar').click()

    }

    async chartsPage(){
        await this.page.getByText('Charts').first().click()
        await this.page.getByText('Echarts').click()

    }

    async tablesAndDataPage(){
        await this.selectGroupMenuItem('Tables & Data')
        await this.page.getByText('Smart Table').click()
        await this.page.getByText('Tree Grid').click()
    }

    async authPageLogin(email: string, password: string, rememberMe: boolean){
        const loginViaAuth = this.page.locator('nb-login', {hasText:"Hello! Log in with your email."})
        await this.selectGroupMenuItem('Auth')
        await this.page.getByText('Login').click()
        await loginViaAuth.getByRole('textbox', {name:"Email"}).fill(email)
        await loginViaAuth.getByRole('textbox', {name:"password"}).fill(password)
        if(rememberMe){
            await loginViaAuth.getByRole('checkbox').check({force: true})
        }

        await loginViaAuth.getByRole('button').click()
    }




    




    }

    

