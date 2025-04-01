Feature: Page Scrolling
  As a user
  I want to verify the page scrolling feature
  So that I can navigate the page easily

  Background: 
    Given I am on the home page
    
  Scenario: Verify page scrolling feature
    When I click the "Up Arrow" button
    Then I should be redirected to the top of the page