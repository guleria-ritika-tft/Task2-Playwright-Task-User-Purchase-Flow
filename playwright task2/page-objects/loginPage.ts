import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  username() {
    return this.page.getByRole("textbox", { name: "Username" });
  }

  password() {
    return this.page.getByRole("textbox", { name: "Password" });
  }

  loginBtn() {
    return this.page.getByRole("button", { name: "Login" });
  }

  async goto() {
    await this.page.goto("/");
  }

  async login(user: string, pass: string) {
    await this.username().fill(user);
    await this.password().fill(pass);
    await this.loginBtn().click();
  }
}
