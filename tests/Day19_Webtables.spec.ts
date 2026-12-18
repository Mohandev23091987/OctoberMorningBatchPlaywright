/*
pre requsites:
1)locator techniques =>chaining , css and xpath
2)single element 
3)Multiple elements


// static webtable

<table>
<thead>
 <tr>
    <th>
    <th>
    <th>
 </tr>
</thead>

<tbody>
   <tr>
     <td>
     <td>
     <td>
   </tr>
   <tr>
     <td>
     <td>
     <td>
   </tr>
   <tr>
     <td>
     <td>
     <td>
   </tr>

</tbody>

</table>




// dynamic webtable
// pagination webtable

*/
import { test, expect, Locator,Response, Page } from '@playwright/test'

test('Handling single element', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    // await page.waitForLoadState('load')


  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
}
)

test('Handling mutliple elements', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/')
    // await page.waitForLoadState('load')


  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.locator('#login-button').click();

  let products = page.locator('.inventory_item_name');

  //products count
   let count = await products.count();
   console.log(count) 

//print all product names

let allproductNames = await products.allTextContents();
console.log('Total Products ', allproductNames)

let found = false;
let expectedProdcut = 'Sauce Labs Fleece Jacket' 

// using loop 
for(let i=0;i < count ; i++){
    let productname = await products.nth(i).textContent()
    console.log(productname)
}


console.log(await products.first().textContent())
console.log(await products.last().textContent())

// print 3rd item text
console.log(await products.nth(2).textContent())




}
)



test('Handling static table', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    // await page.waitForLoadState('load')

    let table = page.locator('[name="BookTable"]')

    //locate all rows
       let rows = table.locator('tbody tr');

       let columns = rows.first().locator('th');

       let rowcount = await rows.count();
       let columnCount = await columns.count();
       console.log('Total rows',rowcount )
       console.log('Total columns',columnCount )


       for(let i=1;i< rowcount ;i++){
       let authorname = await rows.nth(i).locator('td').nth(1).textContent()
       console.log(authorname)

       }


      console.log('===================================')
        for(let i=0;i< rowcount ;i++){
       let cells = await rows.nth(i).locator('th,td').allTextContents()
       console.log(cells)

       }

       console.log('====================')

       console.log(await rows.filter({hasText:'Master In Selenium'}).locator('td').nth(3).textContent())
       ////td[text()='Learn Selenium']/following-sibling::td[3]


}
)