/** Generated from: tests\features\user-logout.feature */
import { test } from "playwright-bdd";

test.describe("User Logout", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am logged in to the site");
  });

  test("User logout successful", async ({ When, Then }) => {
    await When("I click the \"Logout\" button");
    await Then("I should be redirected to the login page");
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});