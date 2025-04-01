Feature: Cart Management
  As a user
  I want to manage my cart
  So that I can purchase items later

  Rule: User can add items to the cart
    Background:
      Given I am on the product detail page

    Scenario: Successfully add item to cart
      When I click the "Add to Cart" button
      Then I should see a success message indicating that the product was added to the cart

    Scenario: Add item to cart from recommended items
      When I click on a recommended item
      And I click the "Add to Cart" button
      Then I should see a success message indicating that the product was added to the cart

  Rule: User can add items to the cart
    Background:
      Given I am in the cart
  
    Scenario: Verify quantity of products in cart
      When I verify the quantity of a product
      Then I should see the correct quantity

    Scenario: Decrease product quantity in cart
      When I see a product with two or more items
      And I click the "minus" button
      Then I should see the quantity of the product decrease

    Scenario: Remove product from cart
      When I see a product with one item
      And I click the "minus" button
      Then the product should be removed from the cart