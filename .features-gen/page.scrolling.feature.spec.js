/** Generated from: tests\features\page.scrolling.feature */
import { test } from "playwright-bdd";

test.describe("Page Scrolling", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am on the home page");
  });

  test("Verify page scrolling feature", async ({ When, Then }) => {
    await When("I click the \"Up Arrow\" button");
    await Then("I should be redirected to the top of the page");
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});