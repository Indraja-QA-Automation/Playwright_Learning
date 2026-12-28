import {test, expect} from '@playwright/test';

test('Verify wrong credentials error message', async ({page})=>{
await page.goto('https://app.wingify.com/#/login');
//username field
let username =await page.locator('#login-username').fill("abc@gmail.com");
//password field
let passwrod = await page.locator('#login-password').fill("abcd");
//click on signin button
let signInButton = await page.locator('#js-login-btn').click();
await page.waitForTimeout(5000);
let errorMessage= await page.locator('#js-notification-box-msg').innerText();
console.log("Error message is : ", errorMessage);
// assertion verification
expect(errorMessage).toBe("Your email, password, IP address or location did not match");
});
                     