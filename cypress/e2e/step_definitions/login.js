import LoginPage from './login.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I is on the login page', () => {
    LoginPage.visit();
})

When('I enters a valid username and password', () => {
    LoginPage.fillUsername('username');
    LoginPage.fillPassword('password');
  
})

When('I clicks the Sign In button', () => {
      LoginPage.signIn();
})

Then('I should be redirected to the homepage', () => {
    cy.get('#account_summary_tab > a').should('be.visible');
    
})