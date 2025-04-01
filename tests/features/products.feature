Feature: Products
  As a user
  I want to view and search for products on the site
  So that I can find what I'm looking for

  Background:
    Given I am on the home page

  Rule: User can view all products and product detail page
    Scenario: View all products and product detail page
      When I click the "All Products" link
      And I click on a product
      Then I should be redirected to the product detail page

  Rule: User can search for a product
    Scenario: Search for a product
      When I type the name of a product in the search bar
      And I click the "Search" button
      Then I should see a list of products related to my search

  Rule: User can view products by brand
    Scenario: View products by brand
      When I click on a brand
      Then I should see a list of products related to the brand
