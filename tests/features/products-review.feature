Feature: Product Review
  As a user
  I want to add a product review
  So that I can share my experience with other users

  Scenario: Add product review
    Given I am on the product detail page
    When I click the "Add Review" button
    And I fill in the review form with valid information
    And I click the "Submit" button
    Then I should see a success message indicating that the review was added successfully