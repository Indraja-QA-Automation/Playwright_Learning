import {chromium} from "playwright";

async function multiUserTest(){
   let browser =await chromium.launch({headless : false});
   // Admin user context
   let adminContext=await browser.newContext();
   let adminPage = await adminContext.newPage();
   adminPage. goto("https://app.vwo.com/login");
   console.log("Admin: on Admin page");

   //Viewer Context
   let viewerContext = await browser.newContext();
   let viewerPage = await viewerContext.newPage();
   viewerPage.goto("https://app.vwo.com/login");
   console.log("Viewer: on viewer page");

   await adminContext.close();
   await viewerContext.close();
   await browser.close();
}

multiUserTest();