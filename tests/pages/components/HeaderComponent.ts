import { Locator, Page, expect } from "@playwright/test";

export class HeaderComponent {
  
  readonly page: Page;
  readonly headerEl: Locator;
  readonly logoEl: Locator;
  readonly navbarEl: Locator;
  readonly navbarHomeEl: Locator;
  readonly navbarProductsEl: Locator;
  readonly navbarCartEl: Locator;
  readonly navbarSignupLoginEl: Locator;
  readonly navbarTestCasesEl: Locator;
  readonly navbarAPITestingEl: Locator;
  readonly navbarVideoTutorialsEl: Locator;
  readonly navbarContactUsEl: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerEl = this.page.locator('header');
    this.logoEl = this.headerEl.getByRole('link', {name: 'Website for automation'});
    this.navbarEl = this.headerEl.getByRole('list');

    this.navbarHomeEl = this.page.getByRole('link', { name: 'Home' });
    this.navbarProductsEl = this.page.getByRole('link', { name: 'Products' });
    this.navbarCartEl = this.page.getByRole('link', { name: 'Cart' });
    this.navbarSignupLoginEl = this.page.getByRole('link', { name: 'Signup / Login' });
    this.navbarTestCasesEl = this.page.getByRole('link', { name: 'Test Cases' });
    this.navbarAPITestingEl = this.page.getByRole('link', { name: 'API Testing' });
    this.navbarVideoTutorialsEl = this.page.getByRole('link', { name: 'Video Tutorials' });
    this.navbarContactUsEl = this.page.getByRole('link', { name: 'Contact us' });
  }

  toHaveAllElements = async () => {
    await expect(this.logoEl).toBeVisible();
    await expect(this.navbarEl).toBeVisible();
    await expect(this.navbarHomeEl).toBeVisible();
    await expect(this.navbarProductsEl).toBeVisible();
    await expect(this.navbarCartEl).toBeVisible();
    await expect(this.navbarSignupLoginEl).toBeVisible();
    await expect(this.navbarTestCasesEl).toBeVisible();
    await expect(this.navbarAPITestingEl).toBeVisible();
    await expect(this.navbarVideoTutorialsEl).toBeVisible();
    await expect(this.navbarContactUsEl).toBeVisible();
  }
}