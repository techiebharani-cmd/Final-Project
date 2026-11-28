class Loginpage {
    constructor(page) {
        this.page = page;
    

    //locators
  this.username = page.locator('#username');
  this.password = page.locator('#password');
  this.submitButton = page.locator('.btn');   

    }

    //navigate to the login page    
async navigate() {
    await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    //enter username
async enterUsername(student) { 
    await this.username.fill(student); 

    }

    //enter password
async enterPassword(Password123) { 
    await this.password.fill(Password123); 
    }

    //click submit button
async clickSubmit() { 
    await this.submitButton.click(); 
    }   

}  


module.exports = { Loginpage };