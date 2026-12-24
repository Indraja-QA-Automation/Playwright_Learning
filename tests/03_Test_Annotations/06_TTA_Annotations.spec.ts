import {test, expect} from '@playwright/test';
//test
test('verify tta application', async({page}) =>{

})
//skip annotation, never executes the script
test.skip('verify payment', async({page})=>{

})
// use test.only(...) temporarily to run only this test and skip all other tests; remove .only before commiting
//  in the file
test('login as Admin', async({page}) => {
    //this runs with rest of the suite, including in CI
})
// fail annotation, this test will always fail
test.fail('verfy cart total price', async()=> {
expect(90).toBe(100); //returns 90, but test fails because we are expecting 100 
})

test.fixme('verify file upload', async() =>{
    //skipped, but flagged as "needs fixing" in the report
})

test('full regression report', async()=>{
    test.slow();
    console.log(test.info().timeout); //90000 instead of 30000, because we marked this test as slow
})

test('mobile layout', async({page, browserName}) =>{
test.fixme(browserName === 'webkit', 'safari renders wrong menu');
await page.goto("https://sdet.live");
})