/*

1)click() => 

2)dblclick()

3)fill => used to enter text in input fields 


4) type()/pressSequentially() => enter the text character by character

5)press() => is used to press keyboard keys

6)check() => this is for checkboxes
it will selects a checkbox  

7)uncheck() => uncheck

8)selectoption => used for dropdowns 
used to select particular option

9)focus

10)blur

11)setinputFiles

12)DragTo

source DragTo => target


13)scrollIntoViewIfneeded()

*/


<<<<<<< HEAD
import { test, expect, Locator,Response } from '@playwright/test'
=======
import { test, expect, Locator } from '@playwright/test'
>>>>>>> 0068cea5261c8b4f84be2ce45af2c442572249af

test('getByText', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username', { exact: true }).fill('standard_user');
    await page.getByPlaceholder('Username', { exact: true }).focus();
    await page.getByPlaceholder('Username', { exact: true }).press('Tab');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret_sauce');
    await page.locator('#login-button').blur()
    await page.locator('#login-button').click();


})


test('Dropdown tet', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#country').selectOption({ label: 'Japan' })

    //await page.getByText('Point Me').hover();

    //   await page.locator('#draggable').focus();

    //   await page.locator('#draggable').dragTo(page.locator('droppable'));

    await page.getByText('Download Files', { exact: true }).scrollIntoViewIfNeeded();
    await page.getByText('Download Files', { exact: true }).click()
    await page.locator('#singleFileInput').setInputFiles(
        "C:\\Users\\Mohan Dev\\Downloads\\Day30_Xpath Axes In Selenium.docx"
    );

})


test('Drag and Drop', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    let source: Locator = page.getByText('Drag me to my target');
    let target: Locator = page.getByText('Drop here');
    await source.dragTo(target);
})

test('Drag and Drop2', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    let source: Locator = page.locator('#draggable');
    let target: Locator = page.locator('#droppable');
    await source.dragTo(target);
})


