/** Generated from: tests\features\user-registation.feature */
import { test } from "playwright-bdd";

test.describe("User Registration", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am on the registration page");
  });

  test("User registration successful", async ({ When, And, Then }) => {
    await When("I fill in the registration form with valid information");
    await And("I click the \"Register\" button");
    await Then("I should be redirected to the product page");
  });

  test.describe("User registration fail", () => {

    test("Example #1", async ({ When, And, Then }) => {
      await When("I fill in the registration form with an an email that is registerd");
      await And("I click the \"Register\" button");
      await Then("I should see an error message indicating that the email is already in use");
    });

    test("Example #2", async ({ When, And, Then }) => {
      await When("I fill in the registration form with an an invalid email");
      await And("I click the \"Register\" button");
      await Then("I should see an error message indicating that the email is invalid");
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});