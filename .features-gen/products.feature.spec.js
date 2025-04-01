/** Generated from: tests\features\products.feature */
import { test } from "playwright-bdd";

test.describe("Products", () => {

  test.beforeEach(async ({ Given }) => {
    await Given("I am on the home page");
  });

  test.describe("User can view all products and product detail page", () => {

    test("View all products and product detail page", async ({ When, And, Then }) => {
      await When("I click the \"All Products\" link");
      await And("I click on a product");
      await Then("I should be redirected to the product detail page");
    });

  });

  test.describe("User can search for a product", () => {

    test("Search for a product", async ({ When, And, Then }) => {
      await When("I type the name of a product in the search bar");
      await And("I click the \"Search\" button");
      await Then("I should see a list of products related to my search");
    });

  });

  test.describe("User can view products by brand", () => {

    test("View products by brand", async ({ When, Then }) => {
      await When("I click on a brand");
      await Then("I should see a list of products related to the brand");
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});