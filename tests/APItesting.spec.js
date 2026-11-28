const { test, expect } = require('@playwright/test');

test('Mock 404 response on Herokuapp', async ({ page }) => {
  // 1. Intercept the request BEFORE triggering it
  await page.route('**/status_codes/200', async (route) => {
    await route.fulfill({
      status: 404,
      contentType: 'text/html',
      body: '<h3>Mocked 404: Page Not Found</h3>',
    });
  });

  await page.goto('https://the-internet.herokuapp.com/status_codes');

  // 2. Click the '200' link and capture the mocked response
  const responsePromise = page.waitForResponse('**/status_codes/200');
  await page.getByRole('link', { name: '200' }).click();
  const response = await responsePromise;

  // 3. Assert the status code and mocked UI content
  expect(response.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Mocked 404: Page Not Found' })).toBeVisible();




});
