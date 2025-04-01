Feature: User Login
  As a registered user
  I want to log in to the site
  So that I can access exclusive resources

  Background: 
    Given I am on the login page

  Scenario: User login successful
    When I fill in the login form with valid information
    And I click the "Login" button
    Then I should be redirected to the home page

  Scenario Outline: User login with fail
    When I fill in the login form with <credential>
    And I click the "Login" button
    Then I should see an <message>
    
    Examples:
      | credentials | result | 
      | incorrect email | error message indicating that the email is incorrect |
      | incorrect password | error message indicating that the password is incorrect |
