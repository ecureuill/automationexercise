Feature: User Registration
  As a user
  I want to register on the site
  So that I can access exclusive resources

  Background: 
    Given I am on the registration page

  Scenario: User registration successful
    When I fill in the registration form with valid information
    And I click the "Register" button
    Then I should be redirected to the product page

  Scenario Outline: User registration fail
    When I fill in the registration form with an <email>
    And I click the "Register" button
    Then I should see <message> 
  
  Examples:
      | email | message | 
      | an email that is registerd  | an error message indicating that the email is already in use |
      | an invalid email | an error message indicating that the email is invalid |
