import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()
}
)

test('WebTable tests to edit row in a able', async ({page}) => {

    //get the row by the UNIQUE text in the row you want to interact with 
    const targetRow = page.getByRole('row', {name: "twitter@outlook.com"})
    //then within that row, select edit button 
    await targetRow.locator('.nb-edit').click()
    //clear the cell first
    await page.locator('input-editor').getByPlaceholder('Age').clear()
    //modify the age to 40
    await page.locator('input-editor').getByPlaceholder('Age').fill('40')
    //then select the complete checkmark 
    await page.locator('.nb-checkmark').click()


    })


    test('Navigate to page 2 of table and edit an a user with specific ID ', async ({page}) => {

        //locate the class of navation box and click on text 2
        await page.locator('.ng2-smart-pagination-nav').getByText('2').click()

        //create a locator for a specifc role  - e.g. ID 11 -> filter will return all comumns in this row, nth1 will take first column, then we want to get the text 11 
        const targetRowbyId = page.getByRole('row', {name: "11"}).filter({has: page.locator('td').nth(1).getByText('11')})
        await targetRowbyId.locator('.nb-edit').click()
        //clear email address field
        await page.locator('input-editor').getByPlaceholder('E-mail').clear()
        //modify the email address 
        await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@test.com')
        //then select the complete checkmark 
        await page.locator('.nb-checkmark').click()
        //validate that the row we edited - column 5 (email) has the new text we added
        await expect(targetRowbyId.locator('td').nth(5)).toHaveText('test@test.com')
    
        })

        test('Filtering the table via value ages ', async ({page}) => {

            //create an array of ages values
            const ages = ["20", "30", "40", "200"]

            //for loop to go through age vaslues, but its assigned values come from the ages array
            for (let age of ages){
                //clear on each iteration
                await page.locator('input-filter').getByPlaceholder('Age').clear()
                //select the age value from ages array 
                await page.locator('input-filter').getByPlaceholder('Age').fill(age)
                //create a quick wait as pw runs too fast
                await page.waitForTimeout(1000)
                //ceate a locator for all rows in table body as a result of the search of each age value
                const ageRows = page.locator('tbody tr')

                //create another loop within the loop where the row will be from the Age rows defined above
                for(let row of await ageRows.all()){
                    //for each loop cycle we will get a cell value for each row
                    const cellValue = await row.locator('td').last().textContent()

                    //we need an IF statement for no data found for the 200 hundred age
                    if (age == "200"){

                        expect(await page.getByRole('table').textContent()).toContain('No data found')

                    }else{


                    //each row as a result will be eaqual to the age
                    expect(cellValue).toEqual(age)

                    }




                }


            }

     
            })