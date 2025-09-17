import LoginPage from './login3.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I open the login page', () => {
    LoginPage.visit();
})

When('I enter an invalid username', () => {
    LoginPage.fillUsername('user@gmail.');
  
})

When('I enter a valid password', () => {
    LoginPage.fillPassword('password');
})

When('I the Sign In button', () => {
      LoginPage.signIn();
})

Then('I should see an error message invalid credentials', () => {
    cy.get('.alert.alert-error').should('contain.text', 'Login and/or password are wrong.');
    
})