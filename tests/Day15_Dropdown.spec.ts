/*
Dropdown => user to select to one option from available mutliple options

1)identify a dropdown
2)Select an option  => 
    a)selectOption  => value, label/visibletext,index

Normal html dropdown => <select >  <option>
Customdropdown =>   <div>    ul li span mat-select etc




*/


import { test, expect, Locator,Response, Page } from '@playwright/test'
test('Standard Dropdowns - selecting options', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
     await page.locator('#country').selectOption('japan')

    await page.locator('#country').selectOption({value:'japan'})
    
    await page.locator('#country').selectOption({label:'France'})

    await page.locator('#country').selectOption({index:2})

})


test('Standard Dropdowns - getting all options', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
     let actualOptions = await page.locator('#country option').allTextContents();

     await page.getByRole('combobox',{name:'Country:'}).selectOption({label:'France'})



     
     let sortedOption = [...actualOptions].sort((a,b)=>a.localeCompare(b));

      expect(actualOptions).toEqual(sortedOption)

    //await expect(page.locator('#country option')).toHaveText(['India','USA'])

    // acutal vs expected

    


})

test('Standard Dropdowns - validations', async ({ page }) => {
   await page.goto('https://testautomationpractice.blogspot.com/')
   await page.locator('#country').selectOption({label:'Australia'})
   console.log(await page.locator('#country').inputValue())
   await expect(page.locator('#country')).toHaveValue('australia')

})


test('Standard Dropdowns - validations2', async ({ page }) => {
   await page.goto('https://testautomationpractice.blogspot.com/')
   let DropDown = await page.locator('#country');
   let actualoptions = await DropDown.getByRole('option').allTextContents();

   console.log(actualoptions);
 
     let countOfOptions = actualoptions.length;

    let count = await DropDown.getByRole('option').count();

   let expectedOptions =[
  'United States',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Australia',
  'Japan',
  'China',
  'Brazil',
  'India'
];

expect(count).toBe(10);
expect(actualoptions.map(a=>a.trim())).toEqual(expectedOptions);
})


//identify a dropdown => click on it => it will display the option

//to identify an option and click on it



async function selectDropdown(page:Page,option:string){
    await page.locator('#country').selectOption(option)
}

async function selectDropdown2(locator:Locator,option:string|{label:string}|{index:number}):Promise<void>{
await locator.selectOption(option)
}



