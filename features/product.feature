Feature: Product Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  # Create a datatable to validate the Price (high to low) and Price (low to high) sort options (top-right) using a Scenario Outline
  Scenario Outline:  Validate product sort by price <sort>
    Given I will login as 'standard_user'
    When I sort the products by "<sort>"
    Then all 6 products should be sorted by price in "<order>" order

    Examples:
      | sort                | order      |
      | Price (low to high) | ascending  |
      | Price (high to low) | descending |
