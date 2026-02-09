import {expect, test} from '@playwright/test'

test.beforeEach(async({page}) =>{
    await page.goto('http://localhost:4200/')

}
)

test.describe('Form Layouts Page for Inputs ', () => {
    test.beforeEach(async({page}) => {
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
    })

    test('Input Fields', async ({page}) => {
        const usingGridEmailInput = page.locator('nb-card', {hasText:"Using the Grid"}).getByRole('textbox', {name:"Email"})
        await usingGridEmailInput.fill('test@test.com')
        await usingGridEmailInput.clear()
        //delays the input of text
        await usingGridEmailInput.pressSequentially('test234@test.com', {delay:500})

        //generic assertion of input fiuld
        const inputValue = await usingGridEmailInput.inputValue()
        expect (inputValue).toEqual('test234@test.com')

        //locator assertion 
        await expect(usingGridEmailInput).toHaveValue('test234@test.com')

        

        })


        
        test('Radio Buttons ', async ({page}) => {
            const usingGridForm = page.locator('nb-card', {hasText:"Using the Grid"})

            //The checkbox is hidden - force:true forces to to be checked
            await usingGridForm.getByLabel('Option 1').check({force:true})

            //another way to select radio buttons
            await usingGridForm.getByRole('radio', {name:'Option 1'}).check({force:true})

            //assert radio button is selected 
            const radioStatus1 = await usingGridForm.getByRole('radio', {name:'Option 1'}).isChecked()
            expect (radioStatus1).toBeTruthy()

            //or you can use this
            await expect (usingGridForm.getByRole('radio', {name:'Option 1'})).toBeChecked()

            //then check Radio Button 2 and ensure Radio button 1 is no longer checked
            await usingGridForm.getByRole('radio', {name:'Option 2'}).check({force:true})
            await expect (usingGridForm.getByRole('radio', {name:'Option 2'})).toBeChecked()
            expect (await usingGridForm.getByRole('radio', {name:'Option 1'}).isChecked()).toBeFalsy()
    
            })

})

test.describe('Modal and Overlays Check Boxes Page', () => {
    test.beforeEach(async({page}) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Toastr').click()
    })


    test('Checkboxes', async ({page}) => {
        //unchecks the currently checked box - if a checkbox is currently checked, check will not change it
        await page.getByRole('checkbox', {name: "Hide on click"}).uncheck({force:true})
        await page.getByRole('checkbox', {name: "Prevent arising of duplicate toast"}).check({force:true})

        //check all boxes and validate
        const allCheckboxes =  page.getByRole('checkbox')
        for (const box of await allCheckboxes.all()){
            await box.check({force: true})
            expect(await box.isChecked()).toBeTruthy()

        }

        //uncheck all boxes and validate
        const uncheckallCheckboxes =  page.getByRole('checkbox')
        for (const box of await uncheckallCheckboxes.all()){
            await box.uncheck({force: true})
            expect(await box.isChecked()).toBeFalsy()

        }

        })
})


test.describe('Dropdown tests', () => {
    test.beforeEach(async({page}) => {

    })
    test('DropDown', async ({page}) => {
        const dropdownMemu = page.locator('ngx-header nb-select')
        await dropdownMemu.click()

        
        //select item via GetByRole List - when the list has a UL tag
        page.getByRole('list')
        const optionList  = page.locator('nb-option-list nb-option')
        //assert all list items appear correctly
        await expect(optionList).toHaveText(["Light", "Dark", "Cosmic", "Corporate"])
        //select cosmic colour
        await optionList.filter({hasText:"Cosmic"}).click()
        //then validate the background changed to cosmic - through styles tab
        const header = page.locator('nb-layout-header')
        await expect (header).toHaveCSS('background-color', 'rgb(50, 50, 89)')
        
        //then change the colour to Dark
        await dropdownMemu.click()
        await optionList.filter({hasText:"Dark"}).click()
        await expect (header).toHaveCSS('background-color', 'rgb(34, 43, 69)')

        // OR to Loop through and validate all colours - you can do the following:
        const colours ={
            "Light": "rgb(255, 255, 255)",
            "Dark": "rgb(34, 43, 69)",
            "Cosmic": "rgb(50, 50, 89)",
            "Corporate": "rgb(255, 255, 255)",
        }

        
        await dropdownMemu.click()
        //this for loop will iterate through the colors object above and will take each value from the list
        for(const colour in colours){
            await optionList.filter({hasText: colour}).click()
            await expect(header).toHaveCSS('background-color', colours[colour])
            //lets add an if condition to close the loop -
            if(colour != "Corporate")
            await dropdownMemu.click()

        }

        //select item via GetByRole listitem - when the list has a LI tag
        page.getByRole('listitem')

        })
})





