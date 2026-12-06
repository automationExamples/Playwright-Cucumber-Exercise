Feature: Login Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario: Validate the login page title
    Then I verify the title "Swag Labs"

  Scenario: Validate login error message
    When I login as 'locked_out_user'
    Then I verify the error message "Epic sadface: Sorry, this user has been locked out."
