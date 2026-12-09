/*
2)getByText()  => text of the webelement

<a  id=123>home</a>

await page.getByText('home')


3)getByLabel()  => 
used form elements(form fields)
want to identify field by using label 

<label for="email">Email Address:</label>
<input type="email" id="email" name="email">


getByLabel('Email Address:')



4)getByPlaceHolder() => it will take placeholder attributes
we can use this locator if element has placeholder attribute


<button class='button' name='123'  placholder='login'>login</login>
getByPlaceHolder('login')


5)getByAltText()  => images which is having alt attribute
<img alt="logo image" src="https://playwright.dev/img/playwright-logo.svg">

getByAltText('logo image')


6)getByTitle() => used for anyelements which having Title attributest\

<button class='button' name='logout' title='logout'>logout</button>


getByTitle('logout')

7)getByTestId() => there are attributes which are exposed by developers for tester to do automation

<button data-testid='login'>login</button>

getByTestId('login')



//CSS

//xpath

//index








*/




import { test, expect } from '@playwright/test'

test('getByText', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.getByText('Submit Form').isVisible();
  
    })


    test('getByLabel', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.getByLabel('Email Address:').fill('xyz@gmail.com');
  
    })


       test('getByPlaceHolder', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.getByPlaceholder('Enter your full name').fill('QA Masters')
  
    })


  test('getByAltText', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.getByAltText('logo image').isVisible();
  
    })


     test('getByTitle', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.getByTitle('Home page link').isVisible();
  
    })

