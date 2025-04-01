/** Generated from: tests\features\products-review.feature */
import { test } from "playwright-bdd";

test.describe("Product Review", () => {

  test("Add product review", async ({ Given, When, And, Then }) => {
    await Given("I am on the product detail page");
    await When("I click the \"Add Review\" button");
    await And("I fill in the review form with valid information");
    await And("I click the \"Submit\" button");
    await Then("I should see a success message indicating that the review was added successfully");
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});