/*
1)Handling multi select dropdowns


*/

import { test, expect, Locator,Response, Page } from '@playwright/test'
test('mutli select dropdown', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    //await page.locator('#colors').selectOption(['Red','Blue'])
  
    await multiSelectDropdown(page.locator('#colors'),['Red','Blue'])
    console.log(await page.locator('#colors option:checked').allInnerTexts())

})

async function multiSelectDropdown(locator:Locator,options:string[]):Promise<void>{
    await locator.selectOption(options)
}

test('Bootstrap Dropdown', async ({ page }) => {
    await page.goto('https://coreui.io/bootstrap/docs/forms/multi-select/')
  
    await page.locator('#search-ms1').click();

    let option =page.locator('#ms1-listbox').getByRole('option',{name:'Angular',exact:true})
    await option.click();

    await expect(option).toHaveAttribute('aria-selected','true')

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



