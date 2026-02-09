import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
}
)

test('Locator Syntax rules', async({page}) =>{
//by tag name
page.locator('input')
//by ID - MOSTLY USE THIS
await page.locator('#inputEmail1').click()
//by Attitbute 
page.locator('[placeholder="Email"]')
//combine different selectors
page.locator('input[placeholder="Email"]')

}
)

test('User Facing Locators', async({page}) =>{
    await page.getByRole('textbox', {name:"Email"}).first().click()
    await page.getByRole('button', {name: "Sign in"}).first().click()
    await page.getByLabel('Email').first().click()
    await page.getByPlaceholder('Jane Doe').click()
    await page.getByText('Using the Grid').click()
    await page.getByTitle('IoT Dashboard').click()

    }
    )

    test('Locating by Parent Elements', async({page}) =>{

        await page.locator('nb-card', {hasText:"Using the Grid"}).getByRole('textbox', {name:"Email"}).click()
        await page.locator('nb-card', {has: page.locator('#inputEmail1')}).getByRole('textbox', {name:"Email"}).click()

    
        }
        )
        test('Reusing Locators', async({page}) =>{
            const basicForm =  await page.locator('nb-card', {hasText:"Basic form"})
            const EmailField = basicForm.getByRole('textbox', {name:"Email"})
            await EmailField.fill('Test@test.com')
            await basicForm.getByRole('textbox', {name:"Password"}).fill('Welcome123')
            await basicForm.getByRole('button').click()
            await expect(EmailField).toHaveValue('Test@test.com')
            }
            )

            test('Extracting values', async({page}) =>{
                //Single text value - To Equal
                const basicForm =  await page.locator('nb-card', {hasText:"Basic form"})
                const buttonText = await basicForm.locator('button').textContent()
                expect (buttonText).toEqual('Submit')

                //all text value - To Contain
                const allRadioButtonsLabels = await page.locator('nb-radio').allTextContents()
                expect (allRadioButtonsLabels).toContain('Option 1')

                //How to find value of inputted text
                const EmailField = basicForm.getByRole('textbox', {name:"Email"})
                await EmailField.fill('Test@Test.com')
                const emailValue = await EmailField.inputValue()
                expect(emailValue).toEqual('Test@Test.com')

                //Get value of attribute
                const placeHolderValue = await EmailField.getAttribute('placeholder')
                expect (placeHolderValue).toEqual('Email')


            
                }
            )

            test('Assertions', async({page}) =>{
                //General Assertion - button contains text Submit (will not wait for conditions)
                const basicFormButton =  await page.locator('nb-card', {hasText:"Basic form"}).locator('button')
                const text = await basicFormButton.textContent()
                expect (text).toEqual('Submit')

                //locator Assertion - locator assertions will always wait to be asserted - (hence await is used)
                await expect(basicFormButton).toHaveText('Submit')

                //Soft Assertions - test can continue excution even if test failed 
                await expect.soft(basicFormButton).toHaveText('Submit')
                await basicFormButton.click()
            
                }
                )

