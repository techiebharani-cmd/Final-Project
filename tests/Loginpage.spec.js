const { test, expect } = require('@playwright/test');
const { Loginpage } = require('../Pages/Loginpage');

//Test using valid credentials

test('Login Page Tests', async ({ page }) => {
    const loginPage = new Loginpage(page);

        //Navigate to application

    await loginPage.navigate();

    //enter username, password and click submit button

    await loginPage.enterUsername('student');
    await loginPage.enterPassword('Password123');
    await loginPage.clickSubmit();

   //verify successful login

   
    
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
    await expect(page.locator('h1')).toHaveText('Logged In Successfully');
    
      
      
    
});


    //Test using invalid credentials

    test('Login using invalid credentials', async ({ page }) => {
    const loginPage = new Loginpage(page);

    //Navigate to application

    await loginPage.navigate();

    //enter username, password and click submit button

    await loginPage.enterUsername('tester');
    await loginPage.enterPassword('Password123');
    await loginPage.clickSubmit();

  
    //verify unsuccessful login
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/');
    await expect(page.locator('.show')).toHaveText('Your username is invalid!');
  });
 
   

