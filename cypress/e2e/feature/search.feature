Feature: Search feature pada website Zero Bank

Scenario: User performs a search feature on the Zero Bank homepage
    Given I accesses the Zero Bank homepage
    When I enters the keyword zero in the search feature
    Then I should see the search results related to the keyword zero
