import { expect, Page } from "@playwright/test";

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  checkoutBtn() {
    return this.page.locator('[data-test="checkout"]');
  }

  async verifyCartContents() {
    await expect(this.page.getByText("Sauce Labs Backpack")).toBeVisible();
  }

  async checkout() {
    await this.checkoutBtn().click();
  }
}
