Feature: Login with invalid password

    Scenario: User login with valid username and invalid password
        Given I am on the login page
        When I enter a valid username
        And I enter an invalid password
        And I click the Sign In button
        Then I should see an error message indicating invalid credentials