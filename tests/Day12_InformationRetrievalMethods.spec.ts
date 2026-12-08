/*

Information Retrieval methods => 

1)textContent() => it will return text content which is there in html representation

<a id=123>    login button
 <p> cccc </p>
</a>

<a>   </a>


2)innerText() => visibletext 


3)innerHTML => it will return the text between starting and ending tag



4)inputValue()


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

test('inputValue', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
  

    let nameinput = page.getByPlaceholder('Username');

    await nameinput.fill('standard_user');

    let output = await nameinput.inputValue();

    console.log(output)
    
})


test('inputValue2', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
  

    let nameinput = page.locator('#name')

    await nameinput.fill('QA maters');

    let output = await nameinput.inputValue();

    console.log(output)
    
})

//getAttribute()

test('getAttribute', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
  

    let nameinput = page.locator('#user-name')

    let output = await nameinput.getAttribute('class')

    console.log(output)
    
})

//allTextContents(), allInnerTexts()

test('allTextContent(), allInnerTexts()', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
  

    let allOptions = page.locator('option')

    console.log(await allOptions.count())

    let output = await allOptions.allTextContents()

    console.log(output)



    console.log('==========================')

     let allinnerText = await allOptions.allInnerTexts();

    console.log(allinnerText)


    await page.locator('option').filter({hasText:'Blue'}).textContent()
    
})

//statemethods 
//isVisible()
//isHidden()
//isEnabled()
//isDisabled()

//isChecked() //checkboxes

// isEditable()

//

//filtering on multiple methods

// first()
// last()

//.nth(3)
















