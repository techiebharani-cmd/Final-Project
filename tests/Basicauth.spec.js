const { test, expect } = require('@playwright/test');

// Set credentials for the browser context in this file
test.use({
  httpCredentials: {
    username: 'admin',
    password: 'admin',
  },
});

test('handle herokuapp basic auth', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/basic_auth');

  // Verify successful login
  const successMessage = page.locator('#content p');
  await expect(successMessage).toContainText('Congratulations! You must have the proper credentials.');
});