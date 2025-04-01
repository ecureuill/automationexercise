Feature: Checkout Process
  As a user
  I want to checkout my cart
  So that I can purchase the items


  Rule: User can proceed to checkout
    Background: 
      Given I am on the cart page

    Scenario: Proceed to Checkout
      When I click the "Proceed to Checkout" button
      Then I should be directed to the checkout page


  Rule: User can verify the details on the checkout page
    Background:
      Given I am on the checkout page

    Scenario: Verify Product Quantity, Prices, and Total on Checkout Page
      When I verify the product quantity, prices, and total
      Then I should see accurate information about the products

    Scenario: Verify Address Details on Checkout Page
      Given I am on the checkout page
      When I verify the address details
      Then I should see accurate information about the address

  Rule: User can add comment to the order
    Background:
      Given I am on the checkout page
    
    Scenario: Add Comment to the Order on Checkout Page
      When I add a comment to the order
      Then I should see the comment added successfully

  Rule: User can place an order
    Background:
      Given I am on the checkout page
    
    Scenario: Place Order on Checkout Page
      When I click the "Place Order" button
      Then I should see a success message confirming the order placement

  Rule: User can add credit card information
    Background:
      Given I am on the payment page

    Scenario: Add Credit Card Information on Payment Page
      When I add my credit card information
      Then I should see the credit card information added successfully

  Rule: User can pay and confirm the order
    Background:
      Given I am on the payment page

    Scenario: Pay and Confirm Order
      Given I have inserted my credit card information
      And I click the "Pay and Confirm Order" button
      Then I should receive an alert confirming the successful order placement
      And I should be redirected to the confirmation page
  
  Rule: User can download the invoice after purchase
    Background:
      Given I am on the confirmation page

    Scenario: Download Invoice after Purchase
      When I click the "Download Invoice" button
      Then I should download a PDF file containing the purchase invoice