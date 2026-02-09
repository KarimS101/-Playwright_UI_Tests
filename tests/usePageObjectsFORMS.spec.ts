import {expect, test} from '@playwright/test'
import { NavigationPage } from '../page-Objects/navigationPage'
import { formLayoutsPage } from '../page-Objects/formLayoutsPage'
import { datePickerPage } from '../page-Objects/datePickerPage'

//imported the NavigationPage

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')

}
)

test('navigagte to each Page', async({page}) =>{
    const navgiteTo = new NavigationPage(page)
    await navgiteTo.formLayoutsPage()
    await navgiteTo.datePickerPage()
    await navgiteTo.smartTablePage()
    await navgiteTo.toastrPage()
    await navgiteTo.tooltipPage()
    await navgiteTo.dialogPage()
    await navgiteTo.windowPage()
    await navgiteTo.extraCompotnentsPage()
    await navgiteTo.chartsPage()
    await navgiteTo.tablesAndDataPage()
    await navgiteTo.authPageLogin('test@test.com', 'passsword1', true)


})

test('Parameterized Logins on Forms Page ', async({page}) =>{
    const navgiteTo = new NavigationPage(page)
    const formLayouts = new formLayoutsPage(page)
    await navgiteTo.formLayoutsPage()
    await formLayouts.submitUsingTheGridFormWithCredentialsAndSelectOption('test!@test.com', 'Welcome 1,', 'Option 2')
    await formLayouts.submitInlineFormWithCredentialsAndCheckBox('Karim Saidi', 'test@test.com', true)
    await formLayouts.submitBasicFormWithCredentialsAndCheckMeOutCheckbox('Dave Smith', 'Password1', true)

})

test.only('Navigate to DatePicker Page', async({page}) =>{
    const navgiteTo = new NavigationPage(page)
    const datePicker = new datePickerPage(page)
    await navgiteTo.datePickerPage()
    //await datePicker.selectCommonDatePickerDateFromToday(70)
    await datePicker.selectDatePickerWthRangeFromToday(5, 8)
    




})