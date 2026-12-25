Feature: Product Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario Outline:  Validate product sort by price <sort>
    Then I will login as 'standard_user'
    Then I will sort the items by "<sort>"
    Then I should see all 6 items sorted by price in "<order>" order

    Examples:
      | sort                | order      |
      | Price (low to high) | ascending  |
      | Price (high to low) | descending |
