/*

checkboxes:
===========
<input 
type=checkbox

checkboxes:
===========

check()
uncheck()
click()

// checked()


RadioButton:
===========
type='radio'

Identification:
GetByRole()

2)ByLabel 

3)CSS

4)TestID

4)Xpath

Radio operations:
==========
check()
click()



*/



import { test, expect, Locator,Response } from '@playwright/test'
test('Checkboxes', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
  

    await page.getByRole('checkbox',{name:'Sunday'}).check();
    
})



test('Radio', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.getByRole('radio',{name:'Male',exact:true}).check();
    
})


/*
async clickCheckbox(name:string){

await page.getByRole('checkbox',{name:name})

}


*/







