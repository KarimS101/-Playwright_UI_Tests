import { test, expect } from '@playwright/test';

test.beforeEach(async({page}) =>{
    await page.goto('http://uitestingplayground.com/ajax')
    await page.locator('#ajaxButton').click()

}
)

test('AutoWait', async({page}) =>{
    const successMessageButton = page.locator('.bg-success')
    //so this waits to click the text message once it appears
    await successMessageButton.click()

    //textConent this waits to validate the text content once it appears - textContent has Autowait assigned
    const successMessageText = await successMessageButton.textContent()
    await expect(successMessageText).toEqual('Data loaded with AJAX get request.')


    //allTextContent does not have autowait assined but still can be used by creating additional wait method
    await successMessageButton.waitFor({state:"attached"})
    const successMessageText2= await successMessageButton.allTextContents()
    expect (successMessageText2).toContain('Data loaded with AJAX get request.')

    //toHaveText also has automatic wait bult in
    await expect(successMessageButton).toHaveText('Data loaded with AJAX get request.')

    //you can override timeout
    //await expect(successMessageButton).toHaveText('Data loaded with AJAX get request.',{timeout: 20000})


    }
    )

    test('Alternative Waits', async({page}) =>{
        const successMessageButton = page.locator('.bg-success')

        //wait for Element
        await page.waitForSelector('.bg-success')

    
    
        const successMessageText2= await successMessageButton.allTextContents()
        expect (successMessageText2).toContain('Data loaded with AJAX get request.')
        }
        )

        test('API Response wait', async({page}) =>{
            const successMessageButton = page.locator('.bg-success')
    
            //wait for particular API response
            await page.waitForResponse('http://uitestingplayground.com/ajaxdata')
    
            const successMessageText2= await successMessageButton.allTextContents()
            expect (successMessageText2).toContain('Data loaded with AJAX get request.')
            }
            )

            test('Timeouts', async({page}) =>{

                const successMessageButton = page.locator('.bg-success')
        
                await successMessageButton.click()

                }
                )