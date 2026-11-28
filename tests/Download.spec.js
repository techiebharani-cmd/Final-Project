const {test, expect} = require('@playwright/test');

test('Download File', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');

  await page.getByRole('link', {name : 'File Download', exact: true }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/download');

  await expect(page.getByRole('heading',{name:'File Downloader'})).toBeVisible();

  //wait for download event  

  const downloadpromise =page.waitForEvent('download');

  //click file

  await page.getByRole('link', {name: 'some-file.txt'}).click();

  const download = await downloadpromise;

  //save the downloaded file

  await download.saveAs('Downloads/' + download.suggestedFilename());

  console.log('File downloaded successfully');


});
