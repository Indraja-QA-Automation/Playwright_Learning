import {test, expect} from '@playwright/test';

test('goto command', async ({page}) =>{
await page.goto('https://app.vwo.com/#login',
    {
    referer : 'https://www.google.com/',
    timeout: 10000,
    waitUntil: 'load'

});
});