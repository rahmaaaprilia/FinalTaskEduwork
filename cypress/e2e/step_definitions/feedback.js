import FeedbackPage from './feedback.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I am on the Feedback page', () => {
    FeedbackPage.visit();
})

When('I fill in the feedback form with valid data', () => {
    FeedbackPage.fillName('name');
    FeedbackPage.fillEmail('email');
    FeedbackPage.fillSubject('subject');
    FeedbackPage.fillQuestions('questions');
})

When('I click the Send Message button', () => {
      FeedbackPage.sendMessage();
})

Then('I should see a confirmation message that the feedback has been submitted', () => {
    cy.get('h3').should('contain.text', 'Feedback');
    
})