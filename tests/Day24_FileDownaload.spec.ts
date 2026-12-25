/*

create a download event and capture download popup
click an button which fires download popup

or

promise.all
    create a download event and capture download popup
    click an button which fires download popup

download.saveAs() => save file to specific location 
download.path() => downloaded path
download.suggestedFile() => it will return default filename
downaload.failure()
downaload.cancel()

*/
import { test, expect } from '@playwright/test'
import * as path from 'path';
import * as fs from 'fs';

test('filechooser upload', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download')
    
    let downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    let download = await downloadPromise;

    download.saveAs('tests/downloads/'+download.suggestedFilename())

    expect(await download.failure()).toBeNull();
    console.log('File downloaded successfuly')
  
}  
)


test('file download using promise all', async ({ page }) => {

 await page.goto('https://demoqa.com/upload-download');
    
let [download] = await Promise.all([page.waitForEvent('download'),page.locator('#downloadButton').click()])

    download.saveAs('download/'+download.suggestedFilename())

    expect(await download.failure()).toBeNull();
    console.log('File downloaded successfuly')
  
}  
)


test('file download in downloads', async ({ page }) => {

 await page.goto('https://demoqa.com/upload-download');
    
let [download] = await Promise.all([page.waitForEvent('download'),page.locator('#downloadButton').click()])

  
let filepath = path.resolve('C:\\Users\\Mohan Dev\\OneDrive\\Pictures',download.suggestedFilename())  //C:\OctberBatchMorning\download\samplefile.png


await download.saveAs(filepath)

  
}  
)

// delete the file if it exists, then download

test('delete file if it exists and download', async ({ page }) => {

 await page.goto('https://demoqa.com/upload-download');
 
 let filepath = path.join('C:\\Users\\Mohan Dev\\Downloads','sampleFile.jpeg')

//check whether file is exists or not

  if(fs.existsSync(filepath)){

    //delete the file if it exists
    fs.unlinkSync(filepath);
    console.log('file is deleted')

  }else{
    console.log('file does not exist')
  }

let [download] = await Promise.all([page.waitForEvent('download'),page.locator('#downloadButton').click()])
download.saveAs(filepath)
  
}  
)


//save it with timestamp

test('Save with timestamp and upload the latest file', async ({ page }) => {

 await page.goto('https://demoqa.com/upload-download');
 
let [download] = await Promise.all([page.waitForEvent('download'),page.locator('#downloadButton').click()])


let originalFile = download.suggestedFilename();  //sampleFile.jpeg

//get extension
let extension = path.extname(originalFile);  // jpeg

//basfilename
let baseName = path.basename(originalFile,extension); //sampleFile

let timestamp = Date.now();

//appendfileName with timstamp

let newFileName = `${baseName}_${timestamp}${extension}`


let filePath = path.join('C:\\Users\\Mohan Dev\\Downloads',newFileName)

download.saveAs(filePath);

// "C:\Users\Mohan Dev\Downloads\sampleFile_25_12_20226_.jpeg"


//upload file 
await page.goto('https://demoqa.com/upload-download')
     let [fileChooser] = await Promise.all([page.waitForEvent('filechooser'),page.locator('#uploadFile').click()])
    await fileChooser.setFiles(filePath)
  
}  
)

