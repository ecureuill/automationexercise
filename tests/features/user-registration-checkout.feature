Feature: User Registration and Checkout Process
  As a user
  I want to place an order using different registration and checkout scenarios
  So that I can efficiently complete my purchase

  Scenario Outline: Place Order - Register while Checkout
    Given I am on the checkout page
    When I choose to register a new account
    And I provide necessary registration details
    And I complete the checkout process
    Then I should see a success message confirming the order placement

  Scenario Outline: Place Order - Register before Checkout
    Given I am a registered user
    And I am logged into my account
    When I add items to my cart
    And I proceed to checkout
    Then I should see a success message confirming the order placement

  Scenario Outline: Place Order - Login before Checkout
    Given I am a registered user
    And I am not logged into my account
    When I add items to my cart
    And I log into my account during checkout
    Then I should see a success message confirming the order placement
