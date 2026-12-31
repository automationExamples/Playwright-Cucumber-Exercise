Feature: Purchase Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario:  Validate successful purchase text
    Then I will login as 'standard_user'
    Then I will add the backpack to the cart
    # TODO: Select the cart (top-right)
    Then I will select the cart
    # TODO: Select Checkout
    Then I will select Checkout
    # TODO: Fill in the First Name, Last Name, and Zip/Postal Code
    Then I will enter the checkout information "Michael" "Jordan" "12345"
    # TODO: Select Continue
    Then I will select Continue
    # TODO: Select Finish
    Then I will select Finish
    # TODO: Validate the text 'Thank you for your order!'
    Then I should see the text 'Thank you for your order!'

  Scenario Outline: Validate checkout error when the <field> is missing
    Then I will login as 'standard_user'
    Then I will add the backpack to the cart
    Then I will select the cart
    Then I will select Checkout
    Then I will enter the checkout information "<firstName>" "<lastName>" "<postalCode>"
    Then I will select Continue
    Then I should see the checkout error message "<error>"
  Examples:
    | field       | firstName | lastName | postalCode | error                          |
    | first name  |           | Jordan   | 12345      | Error: First Name is required  |
    | last name   | Michael   |          | 12345      | Error: Last Name is required   |
    | postal code | Michael   | Jordan   |            | Error: Postal Code is required |