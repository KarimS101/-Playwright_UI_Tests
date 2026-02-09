import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')
})


test('Set value - sliderTest update sliders Sliders', async ({page}) => {

    //update temperatrue attribute
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate( node =>{
        node.setAttribute('cx', '232.630')
        node.setAttribute('cy', '232.630')
    })
    //above is setting the value of the cooridnates manually

    await tempGauge.click()
    
    })

    test('Mouse movement -  sliderTest update sliders Sliders', async ({page}) => {

       
        const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        //scroll the box into view if needed - reccomended before moving mouse tests 
        await tempBox.scrollIntoViewIfNeeded()

        //create coordinates around this box - always starts on the top left hand corner of the box
        const box = await tempBox.boundingBox()
        
        //create a starting coodiates in the centre of the bounding box
        const x = box.x + box.width / 2
        const y = box.y + box.height / 2

        await page.mouse.move(x,y) //mouse to the location where I want to start from
        await page.mouse.down()

        //provide the coordinates you need 
        await page.mouse.move(x + 100, y)
        await page.mouse.move(x + 100, y + 100)

        await page.mouse.up()

        await expect(tempBox).toContainText('30')



    })

    
