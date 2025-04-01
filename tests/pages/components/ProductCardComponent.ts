import { Locator, Page } from "@playwright/test";

export class ProductCardComponent {
  readonly page: Page;
  readonly imageEl: Locator;
  readonly priceEl: Locator;
  readonly nameEl: Locator;
  readonly addToCartEl: Locator;
  readonly viewProductEl: Locator;
  readonly priceOverlayEl: Locator;
  readonly nameOverlayEl: Locator;
  readonly addToCartOverlayEl: Locator;


  constructor(page: Page, product: IProductItem){
    let container = this.page.locator('div.product-info', { has: this.page.getByText(product.name).first()});

    this.imageEl = container.getByRole('img');
    this.priceEl = container.getByText(`Rs. ${product.price}`);
    this.nameEl = container.getByText(product.name);
    this.addToCartEl = container.getByRole('button', {name: 'add to cart'});
    this.viewProductEl = container.getByRole('link', {name: 'view product'});

    container = this.page.locator('div.product-overlay', { has: this.page.getByText(product.name).last()});
    this.priceOverlayEl = container.getByText(`Rs. ${product.price}`);
    this.nameOverlayEl = container.getByText(product.name);
    this.addToCartOverlayEl = container.getByRole('button', {name: 'add to cart'});

  }
}