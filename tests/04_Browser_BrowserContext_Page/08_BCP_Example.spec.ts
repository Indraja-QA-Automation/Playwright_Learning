import {Browser, BrowserContext, Page, chromium} from "playwright";
async function run() {
// LEVEL 1: Launch browser — heaviest operation, do it once
let browser: Browser = await chromium.launch({headless: false});
console.timeLog(browser+ "Browser launched");
//level 2 Create context — fresh session, isolated cookies
let context: BrowserContext = await browser.newContext();
console.log("context launched", context);
//level 3 Create page — tab in the browser
let page: Page =  await context.newPage();
console.log("Page launched", page);
await page.close();
await context.close();
await browser.close();
}

run();


