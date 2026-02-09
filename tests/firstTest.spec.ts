import {test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')

}
)
//Main beforeEach hook that will be executed before each test


test.describe('TestSuite1 - Forms ,', () => {
    test.beforeEach(async({page}) => {
// This beforeEach hook will be executed before the below tests
        await page.getByText('Forms').click()
    })

    test('the first test', async ({page}) => {
        await page.getByText('Form Layouts').click()
    })
    
    test('navigate to date picker', async ({page}) => {
        await page.getByText('Datepicker').click()
    
    
    })
})
//Test Suite 1 to test the Forms Modal 

test.describe('TestSuite2 - Model & Overlay ,', () => {
    test.beforeEach(async({page}) => {
// This beforeEach hook will be executed before the below tests
        await page.getByText('Modal & Overlays').click()
    })

    test('Navigate to Dialog Page', async ({page}) => {
        await page.getByText('Dialog').click()
    })
    
  
})
//Test Suite 2 to test the Modal & Overlay 