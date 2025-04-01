Feature: Contact
  As a user
  I want to contact the site's support
  So that I can report an issue or ask a question

  Background:
    Given I am on the contact page
  
  Scenario: Successfully submit contact form
    When I fill in the contact form with valid information
    And I click the "Submit" button
    Then I should see a success message indicating that the form was submitted successfully