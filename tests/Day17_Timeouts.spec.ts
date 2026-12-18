/*
Timeout means => maximum amount of time playwright waits for an operation 
before throwing an timeout error

Default time 
how can you change this default time  => playwright.config, program level (testcase),Command line

1)Test timeout => maximum execution time for an entire test to execute 

default time =>30 seconds

changing default => config file, test level (describe level) , commandline


2)Expect timeout=> default 5 seconds

program level
configlevel

3)Action timeouts : it doesn't have any default time (it will take test timeout as default)
 click(),fill(),hover(),selectOption()

 configlevel => use{
 actiontimeout:10000
 }

 program

*/

//test => 40 sec




import { test, expect, Locator,Response, Page } from '@playwright/test'

test.describe('SauceDemo Application',()=>{
    test.setTimeout(40_000);

    test('mutli select dropdown', async ({ page }) => {

    //test.setTimeout(40_000)

    
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(31_000);

    //await page.locator('#colors').selectOption(['Red','Blue'])
    await multiSelectDropdown(page.locator('#colors'),['Red','Blue'])
    console.log(await page.locator('#colors option:checked').allInnerTexts())

})

test('Bootstrap Dropdown', async ({ page }) => {
    await page.goto('https://coreui.io/bootstrap/docs/forms/multi-select/')
  
// await page.locator('#search-ms').waitFor({
//     state:'visible',
//     timeout:60000
// })

    await page.locator('#search-ms').click(); //testtimeout

    let option =page.locator('#ms1-listbox').getByRole('option',{name:'Angular',exact:true})
    await option.click();

    await expect(option).toHaveAttribute('aria-selected','true')

    //await page.locator('.product').filter({hasText:'Brocolli'})

    //await page.locator('.product',{hasText:'Brocolli'})
})



test('Searchalbe dropdowns', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/')
  
    await page.locator('#country + span').click();

    await page.locator('span > .select2-search__field').fill('India');

    await page.locator('#select2-country-results > li',{hasText:'India'}).click()

})


//auto suggesion dropdowns

test('Auto sugession dropdowns', async ({ page }) => {
    await page.goto('https://www.google.com/')
  
    await page.locator('[name="q"]').fill('playwright');
    await page.getByRole('listbox').getByText('playwright',{exact:true}).click();
})


test('Dynamic dropdowns', async ({ page }) => {
    await page.goto('https://www.redbus.in/')
   let from = page.locator('#srcinput');
   let to = page.locator('#destinput');

   let suggesstionlist = page.locator('[aria-label="Search suggestions list"]');

   await from.fill('Hyderabad');
   await suggesstionlist.getByText('Kukatpally',{exact:true}).click()

   await to.fill('Bengaluru');
   await suggesstionlist.getByText('Madiwala',{exact:true}).click()

   await expect(from).toHaveValue('Mohan')
    await expect(to).toHaveValue('Bengaluru')


 
})

async function multiSelectDropdown(locator:Locator,options:string[]):Promise<void>{
    await locator.selectOption(options)
}


})

