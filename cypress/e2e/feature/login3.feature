Feature: Login with invalid username

    Scenario: User login with invalid username and valid password
        Given I open the login page
        When I enter an invalid username
        And I enter a valid password
        And I the Sign In button
        Then I should see an error message invalid credentials