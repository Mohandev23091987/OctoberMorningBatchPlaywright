/*

css will have many syntaxes 

1)id   => when an element is having id attribute 

<button id='123' name='login'>

#id

#123

<input type="text" id="username" role="textbox">

page.locator('#username')



2)class  => group elements

.classname

.form

<button class='form'>


3)attribute syntax        [attribute='attributevalue']


<input type="text" id="its username to identify" role="textbox">

tagname[id="username"]

tagname[role="textbox"]

[id*='username'] 

^=    => starts with 
$= => ends with 


//combining 
[type="text"][id="its username to identify"]


//relationship locators 





*/


//import { test, expect } from '@playwright/test'

test('css selector by using ID', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  await page.locator('#username');
  
    })

test('css selector by class', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  let numberofCardElements =await page.locator('.card').count();

  console.log(numberofCardElements)
  
    })


    // [attribute=attribute value]
    // tagname[attribute=attribute value]


    // tagname.classname

    //#id.class

    //[id="textarea"]  //exact match 

    //[id^="text"]  starts with

    //[attribue$=value]

    /*

    [id*="area"]  => contains


    */


    /*
    Relationship locators :

    1)Descendant =>  space  => children + children's childresn

    currentnode 


    2) child >


    3) Adjacent sibing => + => [for="textarea"]+textarea

    4) this following sibings => [for="gender"] ~ div

    */


    /*

    1)firs child  => currentnode:first-child
    2)last child  => currentnode:last-child
    3)nth child  => currentnode:nth-child(2)



    */



import { test, expect } from '@playwright/test'

  test('css selector with filtering', async ({ page }) => {
        
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
  console.log(await page.locator('td'))


  
    })