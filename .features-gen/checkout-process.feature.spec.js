/** Generated from: tests\features\checkout-process.feature */
import { test } from "playwright-bdd";

test.describe("Checkout Process", () => {

  test.describe("User can proceed to checkout", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the cart page");
    });

    test("Proceed to Checkout", async ({ When, Then }) => {
      await When("I click the \"Proceed to Checkout\" button");
      await Then("I should be directed to the checkout page");
    });

  });

  test.describe("User can verify the details on the checkout page", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the checkout page");
    });

    test("Verify Product Quantity, Prices, and Total on Checkout Page", async ({ When, Then }) => {
      await When("I verify the product quantity, prices, and total");
      await Then("I should see accurate information about the products");
    });

    test("Verify Address Details on Checkout Page", async ({ Given, When, Then }) => {
      await Given("I am on the checkout page");
      await When("I verify the address details");
      await Then("I should see accurate information about the address");
    });

  });

  test.describe("User can add comment to the order", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the checkout page");
    });

    test("Add Comment to the Order on Checkout Page", async ({ When, Then }) => {
      await When("I add a comment to the order");
      await Then("I should see the comment added successfully");
    });

  });

  test.describe("User can place an order", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the checkout page");
    });

    test("Place Order on Checkout Page", async ({ When, Then }) => {
      await When("I click the \"Place Order\" button");
      await Then("I should see a success message confirming the order placement");
    });

  });

  test.describe("User can add credit card information", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the payment page");
    });

    test("Add Credit Card Information on Payment Page", async ({ When, Then }) => {
      await When("I add my credit card information");
      await Then("I should see the credit card information added successfully");
    });

  });

  test.describe("User can pay and confirm the order", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the payment page");
    });

    test("Pay and Confirm Order", async ({ Given, And, Then }) => {
      await Given("I have inserted my credit card information");
      await And("I click the \"Pay and Confirm Order\" button");
      await Then("I should receive an alert confirming the successful order placement");
      await And("I should be redirected to the confirmation page");
    });

  });

  test.describe("User can download the invoice after purchase", () => {

    test.beforeEach(async ({ Given }) => {
      await Given("I am on the confirmation page");
    });

    test("Download Invoice after Purchase", async ({ When, Then }) => {
      await When("I click the \"Download Invoice\" button");
      await Then("I should download a PDF file containing the purchase invoice");
    });

  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
});