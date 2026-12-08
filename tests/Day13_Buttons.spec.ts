/*

<button 
perform actions

Identification:
===============

1)getByRole

2)By Text 

3)CSS  => #idvalue

4)TestID

5)xpath


operations:
==========

click()
dblclick()
click({button:'right'})
click({force:true})




*/

import { test, expect, Locator,Response } from '@playwright/test'
test('TextContent vs innerText Vs innerHtml', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
  
    let texContentOutput = await page.locator('#singleFileForm').textContent();

    let innerTextoutput = await page.locator('#singleFileForm').innerText();

    let innerHtml = await page.locator('#singleFileForm').innerHTML();


    console.log(texContentOutput);
    console.log(innerTextoutput);
      console.log(innerHtml);





})

test('Buttons', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/')
 //await page.getByRole('button',{name:'Submit'}).click();

await page.locator('button.submit-btn').click();
console.log( await page.locator('button.submit-btn').getAttribute('class'))  
})


test('handling multiplebuttons', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/')
 //await page.getByRole('button',{name:'Submit'}).click();

let allButons =  page.locator('button');
let countofButtons = await allButons.count();

for(let i=0;i<countofButtons;i++){
  console.log(await allButons.nth(i).textContent())
}


})