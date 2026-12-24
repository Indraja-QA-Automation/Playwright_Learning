import{ test, expect} from '@playwright/test';

test('verify tta application', async ({page}) =>{
    await page.goto("https://sdet.live");
})