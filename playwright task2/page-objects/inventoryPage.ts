import { expect, Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  addBackpackBtn() {
    return this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  cartBadge() {
    return this.page.locator('[data-test="shopping-cart-badge"]');
  }

  cartLink() {
    return this.page.locator('[data-test="shopping-cart-link"]');
  }

  async verifyLogin() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  async addProductToCart() {
    await this.addBackpackBtn().click();
  }

  async verifyProductAdded() {
    await expect(this.cartBadge()).toHaveText("1");
  }

  async openCart() {
    await this.cartLink().click();
  }
}
