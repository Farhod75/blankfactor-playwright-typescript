Feature: User Login and Logout
  As a user
  I want to log in and log out of the system
  So that I can access protected functionality

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I enter username "validUser" and password "validPass"
    And I click the login button
    Then I should be logged in
    And I should see the functionality page

  Scenario: Failed login with invalid credentials
    When I enter username "invalidUser" and password "wrongPass"
    And I click the login button
    Then I should see an error message
    And I should remain on the login page

  Scenario: User logout
    Given I am logged in as "validUser"
    When I click the logout link
    Then I should be logged out
    And I should see the login page

  Scenario: Remember me functionality
    When I enter username "validUser" and password "validPass"
    And I check the "Remember me" checkbox
    And I click the login button
    Then I should be logged in
    When I close and reopen the browser
    Then I should still be logged in

  Scenario: Username validation - too short
    When I enter username "usr" and password "validPass"
    And I click the login button
    Then I should see a validation error
    And the error should mention username length

  Scenario: Password validation - too short
    When I enter username "validUser" and password "12345"
    And I click the login button
    Then I should see a validation error
    And the error should mention password length

  Scenario: Session timeout after inactivity
    Given I am logged in as "validUser"
    When I remain inactive for 20 minutes
    And I attempt to perform an action
    Then I should be logged out automatically
    And I should be redirected to the login page