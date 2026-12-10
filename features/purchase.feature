Feature: Purchase Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario:  Validate successful purchase text
    Given I will login as 'standard_user'
    When I will add the backpack to the cart
    And I open the shopping cart
    And I select checkout
    And I enter the following checkout information:
      | First Name  | Jane  |
      | Last Name   | Smith |
      | Postal Code | 28173 |
    And I select continue
    And I select finish
    Then I should see the purchase confirmation "Thank you for your order!"

  Scenario Outline: Validate required checkout fields - <errorMessage>
    Given I will login as 'standard_user'
    When I will add the backpack to the cart
    And I open the shopping cart
    And I select checkout
    And I enter the following checkout information:
      | First Name  | <firstName>  |
      | Last Name   | <lastName>   |
      | Postal Code | <postalCode> |
    And I select continue
    Then I should see the checkout error message "<errorMessage>"

    Examples:
      | firstName | lastName | postalCode | errorMessage                   |
      |           | Smith    | 28173      | Error: First Name is required  |
      | Jane      |          | 28173      | Error: Last Name is required   |
      | Jane      | Smith    |            | Error: Postal Code is required |

  Scenario: Validate product removal from shopping cart
    Given I will login as 'standard_user'
    When I will add the backpack to the cart
    And I open the shopping cart
    Then I should see "Sauce Labs Backpack" in the shopping cart
    When I remove "Sauce Labs Backpack" from the shopping cart
    Then the shopping cart should be empty
