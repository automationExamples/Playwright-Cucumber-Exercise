Feature: Login Feature

  Background:
    Given I open the "https://www.saucedemo.com/" page

  Scenario: Validate the login page title
    Then I should see the title "Swag Labs"

  Scenario: Validate login error message
    Then I will login as 'locked_out_user'
    Then I should see the error message "Epic sadface: Sorry, this user has been locked out."

  Scenario Outline: Validate login is refused with <reason>
    Then I will login as "<username>" with password "<password>"
    Then I should see the error message "<message>"

    Examples:
      | reason           | username      | password       | message                                                                   |
      | a wrong password | standard_user | wrong_password | Epic sadface: Username and password do not match any user in this service |
      | no username      |               | secret_sauce   | Epic sadface: Username is required                                        |
      | no password      | standard_user |                | Epic sadface: Password is required                                        |

  Scenario: Validate products page cannot be opened without login
    Then I open the "https://www.saucedemo.com/inventory.html" page
    Then I should see the error message "Epic sadface: You can only access '/inventory.html' when you are logged in."
