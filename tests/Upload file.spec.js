const {test, expect} = require('@playwright/test');
test ('File Upload', async ({ page }) => {

await page.goto('https://the-internet.herokuapp.com/');

await page.getByRole('link', { name: 'File Upload' }).click();

await expect(page).toHaveURL('https://the-internet.herokuapp.com/upload');

await expect(page.getByRole('heading', { name: 'File Uploader' })).toBeVisible();

await expect (page.getByRole('button', { name: 'Choose File'})).toBeVisible();

await expect(page.getByRole('button', { name : 'Upload' })).toBeVisible();

await page.getByRole('button', { name: 'Choose File' }).setInputFiles('F:/Playwright Automation/tests/Testfile.txt');

await page.getByRole('button', { name: 'Upload' }).click();

await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();


});