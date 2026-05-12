import { Given, When, Then } from '@cucumber/cucumber';
import { Loginmethod } from '../../tests/testmethods/Loginmethod.js';
import { logindata } from '../../tests/testdata/Logindata.js';

Given('I navigate to the login page', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.navigateToGoogle();
});

When('I enter username {string}', async function(username) {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.getUserName(username);
});

When('I enter password {string}', async function(password) {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.getPassword(password);
});

When('I click the login button', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.getSubmit();
});

Then('I should be logged in successfully', async function() {
  // Add assertion for successful login
  // You can check for a specific element or URL that indicates successful login
  const url = this.page.url();
  console.log('Current URL after login: ' + url);
  // Example: await this.page.waitForSelector('.inventory_list');
});

When('I add Sauce Labs Bolt T-Shirt to cart', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.addItemToCart();
});

When('I go to cart', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.goToCart();
});

When('I click checkout button', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.clickCheckout();
});

When('I fill checkout info with first name {string} last name {string} and zip {string}', async function(firstName, lastName, zip) {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.fillCheckoutInfo(firstName, lastName, zip);
});

When('I click continue button', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.clickContinue();
});

When('I click finish button', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.clickFinish();
});

When('I click back to home', async function() {
  const loginMethod = new Loginmethod(this.page);
  await loginMethod.backToHome();
});

Then('order should be completed successfully', async function() {
  const url = this.page.url();
  console.log('Current URL after order completion: ' + url);
  // Verify success message or redirect to home page
});
