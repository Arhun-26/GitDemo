import { Given, When, Then } from '@cucumber/cucumber';
import { firefox,Browser, Page } from 'playwright';
import { test, expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Given('user launches the browser and verify homepage', async function () {
  browser = await firefox.launch({ headless: false });
  page = await browser.newPage();
  this.page = page;

  await this.page.goto('https://demowebshop.tricentis.com/');
  const title = await this.page.title();
  console.log(title);
 await expect(title).toContain('Demo Web Shop');


});


When('user enters in the search filed', async function () {

await page.fill('#small-searchterms', 'Arun');
await page.click('input[value="Search"]');
browser.close();

//     await page.click('#small-searchterms');
//     await page.fill('#small-searchtermsnpm', 'Arun');
  //  await page.click('#nav-search-submit-button');
 //   browser.close();
});



//

