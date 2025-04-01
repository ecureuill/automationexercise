import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { HeaderComponent } from "./components/HeaderComponent";
import { FooterComponent } from "./components/FooterComponent";
import { ProductCardComponent } from "./components/ProductCardComponent";

export class ProductsPage extends BasePage {
  
  readonly advertisementEl: Locator;
  readonly advertisementImgEl: Locator;
  readonly searchbarInputEl: Locator;
  readonly searchbarButtonEl: Locator;
  readonly sidebarContainerEl: Locator;
  readonly productsContainerEl: Locator;
  
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;
  readonly products: Array<ProductCardComponent>;
  
  constructor(page: Page, products: IProductItem[]){
    super(page, '/products', 'All products');

    this.header = new HeaderComponent(this.page);
    this.footer = new FooterComponent(this.page);
    this.products = new Array<ProductCardComponent>;

    for(const product of products){
      this.products.push(new ProductCardComponent(this.page, product));
    }

    this.advertisementEl = this.page.locator('section#advertisement');
    this.advertisementImgEl = this.advertisementEl.getByAltText('Website for practice');
    this.searchbarInputEl = this.advertisementEl.getByPlaceholder('Search Product');
    this.searchbarInputEl = this.advertisementEl.locator('button#submit_search');
    this.sidebarContainerEl = this.page.locator('div', {has: this.page.getByRole('heading', { name: 'Category'} )});
    this.productsContainerEl = this.page.locator('div', {has: this.page.getByRole('heading', { name: 'All products'})});
  }

  toHaveAllElements = async () => {
    await this.header.toHaveAllElements();
    await this.footer.toHaveAllElements();

    await expect(this.advertisementEl).toBeVisible();
    await expect(this.advertisementImgEl).toBeVisible();
    await expect(this.searchbarButtonEl).toBeVisible();
    await expect(this.searchbarInputEl).toBeVisible();
    await expect(this.sidebarContainerEl).toBeVisible();
    await expect(this.productsContainerEl).toBeVisible();
  }
  
  
}