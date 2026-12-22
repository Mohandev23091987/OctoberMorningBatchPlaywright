/*

Synchronization => its a sync between your automation tool and application

Errors:
timeout errors 
assertion failures
flaky testcases 

Synchronization:
===============
1)Autowaiting
    a)actionalibity checks => await page.getByRole().click();
    b)Auto retrying assertions  => await expect(page.locator()).toBeVisible()

2)Explicit waiting
      a)Element based waits
            waitFor
    
            syntax: await page.locator().waitFor({
              state:'visible',
              timeout:20000;
            })
           
            attached => if element is present in DOM
            detached => removed from DOM 
            visible =>   it is visible in a webpage
            hidden => it will show in DOM but it won't display in webpage

            await page.locator('.loading-spinner').waitFor({
              state:'hidden',
              timeout:20000;
            })


        
      b)Navigation based waits or page load synchronizations

             a) await page.waitForPageLoadState('load')  //do login
                  enter username,password and click login button
             b) await page.waitForURL('https://www.saucedemo.com/inventory.html')


             https://www.saucedemo.com/
             https://www.saucedemo.com/inventory.html


      network based waits
      event based waits

*/

import { test, expect, Locator,Response, Page } from '@playwright/test'

test('Standard Dropdowns - selecting options', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    // await page.waitForLoadState('load')


  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  
  await page.locator('#login-button').click();


  // await page.locator('login-button').isVisible()

  await page.locator('login-button').waitFor({state:'visible'}) // synchronization
  await expect(page.locator('login-button')).toBeVisible()



//MAX_TIMEOUT = 10000
//AVG_TIMEOUT =
//MAX_TIMEOUT

//   await page.waitForURL('https://www.saucedemo.com/inventory.html',{
//     timeout:30000
//   })






})

