/** Generated from: tests\features\user-login.feature */
import { test } from "playwright-bdd";

test.describe("User Login", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am on the login page");
  });

  test("User login successful", async ({ When, And, Then }) => {
    await When("I fill in the login form with valid information");
    await And("I click the \"Login\" button");
    await Then("I should be redirected to the home page");
  });

  test.describe("User login with fail", () => {

    test("Example #1", async ({ When, And, Then }) => {
      await When("I fill in the login form with <credential>");
      await And("I click the \"Login\" button");
      await Then("I should see an <message>");
    });

    test("Example #2", async ({ When, And, Then }) => {
      await When("I fill in the login form with <credential>");
      await And("I click the \"Login\" button");
      await Then("I should see an <message>");
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});