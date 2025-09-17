import LoginPage from './login2.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I am on the login page', () => {
    LoginPage.visit();
})

When('I enter a valid username', () => {
    LoginPage.fillUsername('username');
  
})

When('I enter an invalid password', () => {
    LoginPage.fillPassword('hahaha');
})

When('I click the Sign In button', () => {
      LoginPage.signIn();
})

Then('I should see an error message indicating invalid credentials', () => {
    cy.get('.alert.alert-error').should('contain.text', 'Login and/or password are wrong.');
    
})