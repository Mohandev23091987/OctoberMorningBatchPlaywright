import { test, expect, Locator,Response, Page } from '@playwright/test'

// await expect(actual).matcher(expected);

/*Locator assertion

await expect(locator).toBeVisible();
await expect(page.locator('.loader').toBeHidden();
await expect(locator).toBeEnabled()
await expect(locator).toBeDisabled()
await expect(locator).toHaveText('LoginSuccessful') //exact text
await expect(locator).toContainText('LoginSuccessful')  // parital match
await expect(locator).toHaveValue('') // input fields
await expect(locator).toBeChecked()  // checkboxes 
await expect('button').toHaveCount(50) // handling collection of elements
await expect(locator).toHaveAttribute('id','123')
await expect(locator).toHaveCSS('color','rgb(255,0,0)')
await expect(locator).toBeEditable();


//negative assertion 

await expect(locator).not.toBeEnabled()
await expect(locator).not.toHaveText()



page

expect(page).

webelements 
expect(page.getByrole())


generic assertions
webelement
webelements

expect(200).toBe(200)

*/






//await expect(locator).toBeVisible();

test('Enabled and Visible', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')

    await expect(page.locator('#user-name')).toBeVisible({timeout:10000});
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
    await expect(page.locator('#login-button')).toBeEnabled()

})

test('toHaveText()', async ({ page }) => {
    
    //navigations
    await page.goto('https://www.saucedemo.com/')

    //actions
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
    //assertions
    await expect.soft(page.locator('.title')).toHaveText('Products')

    await expect(page.locator('#user-name')).toBeVisible();

})


test('checkboxes', async ({ page }) => {
    
    //navigations
    await page.goto('https://testautomationpractice.blogspot.com/')

    //actions
    // await page.locator('#sunday').check();

    
    //assertions
    await expect(page.locator('#sunday')).toBeChecked();

})

/*

page Assertions:

toHaveURL()
toHaveTitle()
toHaveScreenshot()
*/


test('Page Assertions', async ({ page }) => {
    
    //navigations
       //actions

    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    //assertions
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

     await expect(page).not.toHaveTitle('Swag Labs123');

//      await page.locator('#lreact-burger-menu-btn').click();
//      await page.locator('# logout_sidebar_link').click();
// await expect(page).toHaveURL('https://www.saucedemo.com/')

    

})



/*
Generic Assertions:
==================

.toBe  => verifying value


*/

test('Generic assertions', async ({ page }) => {
    
    //navigations
       //actions

    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

 let price = await page.locator('[class="inventory_item_price"]').first().innerText();
 console.log(price)

 expect(Number(price.replace('$',''))).toBe(29.99)

expect(100).toBe(100)

expect(50).toBeGreaterThan(40)


let allProducts = await page.locator('.inventory_item_name ').allInnerTexts();

console.log(allProducts)

expect(allProducts).toContain('Sauce Labs Backpack')

let allProducts2:string[] = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)'
];

expect(allProducts2).toContain('Sauce Labs Onesie')

expect(['Plawright','sel']).toContain('sel')


let allProducts3 =  await page.locator('.inventory_item_name ').allInnerTexts();


expect(allProducts3).toHaveLength(6);

expect(allProducts3.length>5).toBeTruthy()
})



test('Soft assertions', async ({ page }) => {
    
    //navigations
    expect(30).toBe(40);
    expect(30).toBeGreaterThan(20);
    expect(15).toBeLessThan(10);

})
