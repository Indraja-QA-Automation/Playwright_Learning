import {Browser, chromium, BrowserContext, Page} from "Playwright";

async function run(){
    let browser: Browser = await chromium.launch({headless : false});
    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();
    await page.goto("https://app.vwo.com/login");
    console.log("Title is :", await page.title());
    await page.close();
    await context.close();
    await browser.close();
}

run();
