import { Page, expect } from "@playwright/test";

//need to export your Page class to allow other classes to use it
export class datePickerPage{

    readonly page: Page
    //constructer expects a page parameter to be passed inside class file
    constructor(page: Page){
        this.page = page

    }

    async selectCommonDatePickerDateFromToday(numberOfDatsFromToday: number){

        const calendarInputFied = this.page.getByPlaceholder('Form Picker') 
        await calendarInputFied.click()
        const dateToAssert = await this.selectDateInTheCalendar(numberOfDatsFromToday)
        await expect(calendarInputFied).toHaveValue(dateToAssert)
        
    }

    async selectDatePickerWthRangeFromToday(startDayFromToday: number, endDayFromToday: number){
        const calendarInputFied = this.page.getByPlaceholder('Range Picker') 
        await calendarInputFied.click()
        const dateToAssertStart = await this.selectDateInTheCalendar(startDayFromToday)
        const dateToAssertEnd = await this.selectDateInTheCalendar(endDayFromToday)
        const dateToAssert = `${dateToAssertStart} - ${dateToAssertEnd}`
        await expect(calendarInputFied).toHaveValue(dateToAssert)


    }

    private async selectDateInTheCalendar(numberOfDatsFromToday: number){
        let date = new Date()
                date.setDate(date.getDate()+numberOfDatsFromToday)
                const expectedDate = date.getDate().toString()
                const expectedMothShort = date.toLocaleString('En-US', {month: 'short'})
                const expectedMothLong = date.toLocaleString('En-US', {month: 'long'})
                const expectedYear = date.getFullYear()
                const dateToAssert = `${expectedMothShort} ${expectedDate}, ${expectedYear}`
        
                let calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent() 
                const expectedMonthAndYear = `${expectedMothLong} ${expectedYear}`
                while(!calendarMonthAndYear.includes(expectedMonthAndYear)){
        
                    await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click()
                    calendarMonthAndYear = await this.page.locator('nb-calendar-view-mode').textContent() 
                }
                await this.page.locator('.day-cell.ng-star-inserted').getByText(expectedDate, {exact: true}).click()

                return dateToAssert
    }
}