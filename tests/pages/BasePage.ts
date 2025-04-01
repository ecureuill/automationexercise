import { Page, expect } from "@playwright/test";
export abstract class BasePage {
  readonly page: Page;
  readonly url: string;
  readonly title: string;

  constructor(page: Page, url: string, title: string){
    this.page = page;
    this.url = url;
    this.title = title;
  }

  visit = async () => {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  toBe = async () => {
    if(this.title.length === 0)
      await expect(this.page) .toHaveTitle('Automation Exercise');
    else
      await expect(this.page) .toHaveTitle(`Automation Exercise - ${this.title}`);
  }

  abstract toHaveAllElements();
}