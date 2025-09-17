import ForgotPasswordPage from './forgotpassword.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I in login page', () => {
    ForgotPasswordPage.visit();
})

Given('I click the Forgot Password link', () => {
  cy.visit('http://zero.webappsecurity.com/forgot-password.html')
})

When('I enter a valid email address', () => {
    ForgotPasswordPage.fillEmail('rahma@gmail.com');
})

When('I click the Send Password button', () => {
      ForgotPasswordPage.sendPassword();
})

Then('I should see a confirmation message indicating that a reset link has been sent', () => {
    cy.get('h3').should('contain.text', 'Forgotten Password');
    
})