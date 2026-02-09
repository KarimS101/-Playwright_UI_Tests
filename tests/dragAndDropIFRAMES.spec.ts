import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')

}
)

test('drag and drop into an iframe', async ({page}) => {
//create the key locator of the iframe first
    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
//then we call frame locator to step inside the Iframe and use drag to 
    await frame.locator('li', {hasText:"High Tatras 2"}).dragTo(frame.locator('#trash'))

     //assert that this has been added 
     await expect(frame.locator('#trash li h5')).toHaveText(["High Tatras 2"])


    })

    test('precise control using mouse to drag', async ({page}) => {
        //create the key locator of the iframe first
            const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')
        //then we call frame locator to step inside the Iframe and use drag to 
            await frame.locator('li', {hasText:"High Tatras 4"}).hover()
            await page.mouse.down()
            await frame.locator('#trash').hover()
            await page.mouse.up()

            //assert that this has been added 
            await expect(frame.locator('#trash li h5')).toHaveText(["High Tatras 4"])
        
        
            })

