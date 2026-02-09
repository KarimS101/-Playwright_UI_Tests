import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()
}
)

test('Test ToolTip', async ({page}) => {

    //identify the card where the button is located
    const tooltipCard = page.locator('nb-card', {hasText:"Tooltip Placements"})  
    //identify the button and hover over to get the tooltip
    await tooltipCard.getByRole('button', {name: "TOP"}).hover() 
    //identify the tooltip via DOM locator and set it to text conent  
    const tooltip = await page.locator('nb-tooltip').textContent() 
    //validate the tooltip matches 
    expect (tooltip).toEqual('This is a tooltip')



    

    })