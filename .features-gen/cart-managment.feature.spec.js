/** Generated from: tests\features\cart-managment.feature */
import { test } from "playwright-bdd";

test.describe("Cart Management", () => {

  test.describe("User can add items to the cart", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the product detail page");
    });

    test("Successfully add item to cart", async ({ When, Then }) => {
      await When("I click the \"Add to Cart\" button");
      await Then("I should see a success message indicating that the product was added to the cart");
    });

    test("Add item to cart from recommended items", async ({ When, And, Then }) => {
      await When("I click on a recommended item");
      await And("I click the \"Add to Cart\" button");
      await Then("I should see a success message indicating that the product was added to the cart");
    });

  });

  test.describe("User can add items to the cart", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am in the cart");
    });

    test("Verify quantity of products in cart", async ({ When, Then }) => {
      await When("I verify the quantity of a product");
      await Then("I should see the correct quantity");
    });

    test("Decrease product quantity in cart", async ({ When, And, Then }) => {
      await When("I see a product with two or more items");
      await And("I click the \"minus\" button");
      await Then("I should see the quantity of the product decrease");
    });

    test("Remove product from cart", async ({ When, And, Then }) => {
      await When("I see a product with one item");
      await And("I click the \"minus\" button");
      await Then("the product should be removed from the cart");
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});