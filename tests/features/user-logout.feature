Feature: User Logout
  As a logged-in user
  I want to log out of the site
  So that I can exit my account

  Background:
    Given I am logged in to the site

  Scenario: User logout successful
    When I click the "Logout" button
    Then I should be redirected to the login page
