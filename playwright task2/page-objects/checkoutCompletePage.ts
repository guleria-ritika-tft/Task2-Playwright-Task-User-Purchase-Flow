import { expect, Page } from "@playwright/test";

export class CheckoutCompletePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyOrderSuccess() {
    await expect(
      this.page.getByText("Thank you for your order!"),
    ).toBeVisible();
  }

  async logout() {
    await this.page.locator("#react-burger-menu-btn").click();

    await this.page.locator("#logout_sidebar_link").click();
  }

  async verifyLogout() {
    await expect(this.page).toHaveURL("https://www.saucedemo.com/");
  }
}
