import {test, expect} from '@playwright/test';

test('Wingify freetrail login error message validation', async ({page}) =>{
    await page.goto('https://wingify.com/free-trial/');
    let emailField =await page.locator('#free-trial-step1-email').fill("abcd");
    let firstCheckbox= await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox').click();
    let secondCheckbox = await page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox').click();
    let createAccountButton = await page.locator("[class ='WButton WButton--full WButton--bounce-y btn-modal-form-submit']").click();
    await page.waitForTimeout(5000);
    let errorMessage=await page.locator("//div[contains(text(),'The email address ')]").innerText();
    console.log("Error message is : ", errorMessage);
    // assertion verification
    expect(errorMessage).toBe("The email address you entered is incorrect.");
})