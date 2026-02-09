import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()
}
)
//this is not reccomended to do as Date is hard cododed
test('Hard codedDatePicker', async ({page}) => {

    const calendarInputFied = page.getByPlaceholder('Form Picker') 
    await calendarInputFied.click()


    //specify the additional flag with exact = true (so we can select the first of the month without other 1s showing)
    await page.locator('[class="day-cell ng-star-inserted"]').getByText('1', {exact: true}).click()
    await expect(calendarInputFied).toHaveValue('Feb 1, 2026')
    

    })

    //DYNAMIC DATE PICKER - BETTER TO USE
    test('Dynamic DatePicker', async ({page}) => {

        const calendarInputFied = page.getByPlaceholder('Form Picker') 
        await calendarInputFied.click()

        let date = new Date()
        date.setDate(date.getDate() + 200)
        const expectedDate = date.getDate().toString()
        //this gets a short version of the month ie. FEB, MAR, APR
        const expectedMothShort = date.toLocaleString('En-US', {month: 'short'})
        //this gets a long version of the month ie. FEBRUARY, MARCH, APRIL
        const expectedMothLong = date.toLocaleString('En-US', {month: 'long'})
        //this gets the full year
        const expectedYear = date.getFullYear()
        //now we are building the string to assert the value inputted
        const dateToAssert = `${expectedMothShort} ${expectedDate}, ${expectedYear}`

        //we need to create a variable if the date selected is outside the current month we need to navigate to it
        let calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent() 
        //create a constant with the format of the above variable
        const expectedMonthAndYear = `${expectedMothLong} ${expectedYear}`
        //while loop - if my calendar month and year does not include the expected month and year - I want to click next month btn
        while(!calendarMonthAndYear.includes(expectedMonthAndYear)){

            //click on the chevron right arrow to select the next month
            await page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
            //get the text again and again until it finds the correct month and year
            calendarMonthAndYear = await page.locator('nb-calendar-view-mode').textContent() 
        }
        //specify the additional flag with exact = true (so we can select the first of the month without other 1s showing)
        await page.locator('[class="day-cell ng-star-inserted"]').getByText(expectedDate, {exact: true}).click()
        await expect(calendarInputFied).toHaveValue(dateToAssert)
    
        })

