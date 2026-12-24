import{test, expect} from '@playwright/test';

test.describe('verify login scenarios', ()=>{
test('verify with valid crendentials', async({page}) =>{
    await page.goto("https://app.thetestingacademy.com/playwright/");
});
test ('verify with invalid credentials', async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/");
});
test.skip('verify admin page', async({page})=>{
    //skip is used to skip the test case execution
});
test.fixme('verify checkout', async({page}) =>{
//never execute this test
});
});