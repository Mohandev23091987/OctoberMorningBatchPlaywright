/*
Popups are two types


1)Dialog => which arises from the browser  example:form is submitted successfuly
a)register the popup
  page.on 
b)handle the popup

      methods:
        operation:
      - dialog.accept()=> it will click on ok button
      - dialog.dimiss() => to click on cancel button
        retrieval methods: 
      - dialog.message() => retrive the message in dialog
      - dialog.type() => return type of the dialog
      - dialog.defaultValue() => only for prompt alert , it will return defualt value

types of dialoag
  -simple => ok 
  -confirmation => ok, cancel
  -prompt  => type some confirmation message then click on the buttons

2)window popups => this will arise from your operation system => upload popup 


Promise.all()
waitForEvent()

page.waitForEvent('dailog');  + promises
page.waitForEvent('filechooser')
page.waitForEvent('poup')

//popup  =>  newtab or newwindow

waitForEvent()
Promises

//browser context

context.waitForEvent('page')

//Browser



*/



import { test, expect, Locator,Response, Page } from '@playwright/test'

test('Handling dialogs', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //registering the popup
    // listener
    page.once('dialog', async (dialog)=>{
     
        console.log('Alert Type:',dialog.type())
        console.log('Alert message:',dialog.message())

        //validation
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toBe('I am an alert box!')

        //operations on dialog
        dialog.accept();  // click on Ok button

    })


    await page.getByRole('button',{name:'Simple Alert'}).click();

}
)