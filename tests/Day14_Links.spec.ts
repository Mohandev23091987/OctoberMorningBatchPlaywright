/*
<a

getByRole('link',name:{})

css => #id

getByText()

.locator(xpath)

.getByTestID

operations:
==========
click()
dblclick()
click({button:'right'})
click({force:true})


*/


import { test, expect, Locator,Response } from '@playwright/test'
test('Buttons', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('#crosscol').getByRole('link',{name:'Home',exact:true}).click();
    console.log(await page.locator('#crosscol').getByRole('link',{name:'Home',exact:true}).getAttribute('href'))
    console.log(await page.locator('#crosscol').getByRole('link').allInnerTexts())


    await page.locator('#crosscol').filter({hasText:'Home'}).getAttribute('href')






})