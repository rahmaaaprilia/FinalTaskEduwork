Feature: Forgot Password

    Scenario: User requests password reset with a valid email
        Given I in login page
        When I click the Forgot Password link
        And I enter a valid email address
        And I click the Send Password button
        Then I should see a confirmation message indicating that a reset link has been sent