import { Page } from "@playwright/test";
import { NavigationPage } from '../page-Objects/navigationPage'
import { formLayoutsPage } from '../page-Objects/formLayoutsPage'
import { datePickerPage } from '../page-Objects/datePickerPage'

//need to export your Page class to allow other classes to use it
export class pageManager{

    private readonly page: Page
    private readonly navigationPage: NavigationPage
    private readonly formLayouts: formLayoutsPage
    private readonly datePicker: datePickerPage


    //constructer expects a page parameter to be passed inside class file
    constructor(page: Page){
        this.page = page
        this.navigationPage = new NavigationPage(this.page)
        this.formLayouts = new formLayoutsPage(this.page)
        this.datePicker = new datePickerPage(this.page)
    
    }

    navigateTo(){
        return this.navigationPage
    }

    onFormLayoutsPage(){
        return this.formLayouts
    }
    onDatePickerPage(){
        return this.datePicker
    }
}