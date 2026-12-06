Feature: Purchase Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario:  Validate successful purchase text
    When I login as 'standard_user'
    And I add the backpack to the cart
    And I open the cart
    And I click Checkout
    And I enter the checkout information
    And I click Continue
    And I click Finish
    Then I verify the purchase message "Thank you for your order!"
