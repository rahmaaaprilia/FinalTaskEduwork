Feature: Form Feedback

    Scenario: User submits feedback successfully
        Given I am on the Feedback page
        When I fill in the feedback form with valid data
        And I click the Send Message button
        Then I should see a confirmation message that the feedback has been submitted