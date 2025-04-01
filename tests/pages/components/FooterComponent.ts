import { Locator, Page, expect } from "@playwright/test";

export class FooterComponent {
  readonly page: Page;
  readonly footerEl: Locator;
  readonly footerHeadingEl: Locator;
  readonly footerTextEl: Locator;
  readonly footerCopyrightEl: Locator;
  readonly subscriptionInputEl: Locator;
  readonly subscriptionButtonEl: Locator;

  constructor(page: Page){
    this.page = page;

    this.footerEl = this.page.locator('footer');
    this.footerHeadingEl = this.footerEl.getByRole('heading', { name: 'subscription'});
    this.footerTextEl = this.footerEl.getByText('Get the most recent updates from our site and be updated your self...');
    this.footerCopyrightEl = this.footerEl.getByText('Copyright © 2021 All rights reserved');
    this.subscriptionInputEl = this.footerEl.getByPlaceholder('Your email address');
    this.subscriptionButtonEl = this.footerEl.getByRole('button'); 
  }

  toHaveAllElements = async () => {
    await expect(this.footerEl).toBeVisible();
    await expect(this.subscriptionButtonEl).toBeVisible();
    await expect(this.subscriptionInputEl).toBeVisible();
    await expect(this.footerHeadingEl).toBeVisible();
    await expect(this.footerTextEl).toBeVisible();

  }
}

