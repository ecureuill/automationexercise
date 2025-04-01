/** Generated from: tests\features\contact.feature */
import { test } from "playwright-bdd";

test.describe("Contact", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am on the contact page");
  });

  test("Successfully submit contact form", async ({ When, And, Then }) => {
    await When("I fill in the contact form with valid information");
    await And("I click the \"Submit\" button");
    await Then("I should see a success message indicating that the form was submitted successfully");
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});