/*

file upload:
===========


first way:
=========

single file upload:
field => <input type=file id="fileUpload">
setinputFiles('filenamepath')

multiple file upload:
================
<input type=file id='multiplefileupload'

Second Ways:
===========
waitForEvent => popupsn, new pages 


page.waitForEvent('EventName')



let filechooserPromise = page.waitForEvent('filechooser')
await locator.click()

let filechooser = await filechooserPromise

filechooser.setFiles()

*/


import { test, expect, Locator,Response, Page } from '@playwright/test'

test('Handling dialogs', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    await page.locator('#singleFileInput').setInputFiles('testdata/files/upload.txt')

    await page.getByText('Upload Single File').click();

   await expect(page.locator('#singleFileStatus')).toContainText('upload.txt')

}  
)


test('multiple file upload', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    await page.locator('#multipleFilesInput').setInputFiles(['testdata/files/upload.txt','testdata/files/Day41_Playwright_Timeouts_Complete_Notes.docx.pdf'])

    await page.getByText('Upload Multiple Files').click();

   await expect(page.locator('#multipleFilesStatus')).toContainText('upload.txt')
   await expect(page.locator('#multipleFilesStatus')).toContainText('Day41_Playwright_Timeouts_Complete_Notes.docx.pdf')
}  
)

test('filechooser upload', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download')
     let [fileChooser] = await Promise.all([page.waitForEvent('filechooser'),page.locator('#uploadFile').click()])
    await fileChooser.setFiles('testdata/files/upload.txt')
    await expect(page.locator('#uploadedFilePath')).toContainText('upload.txt')
}  
)

test.only('multiple uploads', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
     let [fileChooser] = await Promise.all([page.waitForEvent('filechooser'),page.locator('#multipleFilesInput').click()])
     await fileChooser.setFiles(['testdata/files/upload.txt','testdata/files/Day41_Playwright_Timeouts_Complete_Notes.docx.pdf'])
    //await expect(page.locator('#uploadedFilePath')).toContainText('upload.txt')
    await page.getByText('Upload Multiple Files').click()
}  
)


