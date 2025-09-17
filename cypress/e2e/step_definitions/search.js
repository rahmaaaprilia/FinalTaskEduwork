import SearchPage from './search.page';
const { Given, When, Then} = require ('@badeball/cypress-cucumber-preprocessor');

Given('I accesses the Zero Bank homepage', () => {
    SearchPage.visit();
})

When('I enters the keyword zero in the search feature', () => {
    SearchPage.fillSearch('zero {enter}');
})

Then('I should see the search results related to the keyword zero', () => {
    cy.get('h2').should('contain.text', 'Search Results:');
})