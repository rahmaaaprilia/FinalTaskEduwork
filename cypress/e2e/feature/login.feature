Feature: Login username and password valid

    Scenario: User login with valid credentials
        Given I is on the login page
        When I enters a valid username and password
        And I clicks the Sign In button
        Then I should be redirected to the homepage