Feature: Product Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario Outline:  Validate product sort by price <sort>
    When I login as 'standard_user'
    And I sort all items by order - "<sort>"
    Then I verify all items are sorted correctly by order - "<sort>"

    Examples:
      | sort                |
      | Price (low to high) |
      | Price (high to low) |
